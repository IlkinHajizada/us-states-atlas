/// The atlas as a Mac app: one window that shows the built site from files inside the app,
/// so it needs neither a server nor the internet. Built by scripts/build-mac-app.sh.
import AppKit
import UniformTypeIdentifiers
import WebKit

/// Answers atlas://site/... with the files of the built site.
final class SiteFiles: NSObject, WKURLSchemeHandler {
    static let scheme = "atlas"
    static let home = URL(string: "atlas://site/")!
    private let root = Bundle.main.resourceURL!.appending(path: "site").standardizedFileURL

    func webView(_ webView: WKWebView, start task: any WKURLSchemeTask) {
        guard let url = task.request.url else { return }
        let found = file(at: url.path(percentEncoded: false))
        let file = found ?? root.appending(path: "404.html")
        guard let data = try? Data(contentsOf: file) else {
            return task.didFailWithError(URLError(.fileDoesNotExist))
        }
        var type = UTType(filenameExtension: file.pathExtension)?.preferredMIMEType ?? "application/octet-stream"
        if type.hasPrefix("text/") { type += "; charset=utf-8" }
        let response = HTTPURLResponse(
            url: url, statusCode: found == nil ? 404 : 200, httpVersion: nil, headerFields: ["Content-Type": type])!
        task.didReceive(response)
        task.didReceive(data)
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: any WKURLSchemeTask) {}

    private func file(at path: String) -> URL? {
        var file = root.appending(path: path).standardizedFileURL
        guard file.path.hasPrefix(root.path) else { return nil }
        if file.pathExtension.isEmpty { file.append(path: "index.html") }
        return FileManager.default.fileExists(atPath: file.path) ? file : nil
    }
}

final class App: NSObject, NSApplicationDelegate, WKNavigationDelegate, WKUIDelegate {
    private static let lastPage = "lastPage"
    private var window: NSWindow!
    private var webView: WKWebView!
    private var watchers: [NSKeyValueObservation] = []

    func applicationDidFinishLaunching(_ notification: Notification) {
        let configuration = WKWebViewConfiguration()
        configuration.setURLSchemeHandler(SiteFiles(), forURLScheme: SiteFiles.scheme)
        webView = WKWebView(frame: .zero, configuration: configuration)
        webView.navigationDelegate = self
        webView.uiDelegate = self
        webView.allowsBackForwardNavigationGestures = true
        webView.underPageBackgroundColor = .sign

        window = NSWindow(
            contentRect: NSRect(x: 0, y: 0, width: 1280, height: 860),
            styleMask: [.titled, .closable, .miniaturizable, .resizable], backing: .buffered, defer: false)
        window.contentView = webView
        window.contentMinSize = NSSize(width: 360, height: 480)
        window.isReleasedWhenClosed = false
        // The title bar continues the sign at the top of the page: green for the US, blue for Europe.
        window.titlebarAppearsTransparent = true
        window.titleVisibility = .hidden
        window.backgroundColor = .sign
        window.center()
        window.setFrameAutosaveName("Atlas")

        watchers = [
            webView.observe(\.title) { [weak self] webView, _ in
                MainActor.assumeIsolated { self?.window.title = webView.title ?? "" }
            },
            webView.observe(\.themeColor) { [weak self] webView, _ in
                MainActor.assumeIsolated {
                    let color = webView.themeColor ?? .sign
                    self?.window.backgroundColor = color
                    webView.underPageBackgroundColor = color
                }
            },
            // Opens next time where the reader stopped, which also keeps the language.
            webView.observe(\.url) { webView, _ in
                MainActor.assumeIsolated { UserDefaults.standard.set(webView.url?.absoluteString, forKey: Self.lastPage) }
            },
        ]
        let last = UserDefaults.standard.string(forKey: Self.lastPage).flatMap(URL.init)
        webView.load(URLRequest(url: last?.scheme == SiteFiles.scheme ? last! : SiteFiles.home))

        NSApp.mainMenu = menu()
        window.makeKeyAndOrderFront(nil)
        NSApp.activate()
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { true }
    func applicationSupportsSecureRestorableState(_ app: NSApplication) -> Bool { true }

    // MARK: Links

    /// Pages of the atlas open here; sources and licences open in the default browser.
    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction) async -> WKNavigationActionPolicy {
        guard let url = action.request.url, url.scheme != SiteFiles.scheme, url.scheme != "about" else { return .allow }
        NSWorkspace.shared.open(url)
        return .cancel
    }

    /// A page that is gone after an update: start from the first page.
    func webView(_ webView: WKWebView, decidePolicyFor response: WKNavigationResponse) async -> WKNavigationResponsePolicy {
        let missing = (response.response as? HTTPURLResponse)?.statusCode == 404
        if missing, webView.backForwardList.currentItem == nil {
            webView.load(URLRequest(url: SiteFiles.home))
            return .cancel
        }
        return .allow
    }

    /// Links that ask for a new window, and "Open in New Window" in the context menu.
    func webView(
        _ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration,
        for action: WKNavigationAction, windowFeatures: WKWindowFeatures
    ) -> WKWebView? {
        webView.load(action.request)
        return nil
    }

    // MARK: Menu

    @objc private func openHome() { webView.load(URLRequest(url: SiteFiles.home)) }
    @objc private func zoomIn() { webView.pageZoom = min(webView.pageZoom * 1.1, 3) }
    @objc private func zoomOut() { webView.pageZoom = max(webView.pageZoom / 1.1, 0.5) }
    @objc private func resetZoom() { webView.pageZoom = 1 }

    private func menu() -> NSMenu {
        let name = Bundle.main.object(forInfoDictionaryKey: "CFBundleName") as? String ?? ""
        let hideOthers = NSMenuItem("Digərlərini gizlət", #selector(NSApplication.hideOtherApplications), "h")
        hideOthers.keyEquivalentModifierMask = [.command, .option]
        let fullScreen = NSMenuItem("Tam ekran", #selector(NSWindow.toggleFullScreen), "f")
        fullScreen.keyEquivalentModifierMask = [.command, .control]

        let bar = NSMenu()
        bar.add(name, [
            NSMenuItem("\(name) haqqında", #selector(NSApplication.orderFrontStandardAboutPanel(_:))),
            .separator(),
            NSMenuItem("Gizlət", #selector(NSApplication.hide), "h"),
            hideOthers,
            .separator(),
            NSMenuItem("Çıx", #selector(NSApplication.terminate), "q"),
        ])
        bar.add("Redaktə", [
            NSMenuItem("Geri al", Selector(("undo:")), "z"),
            NSMenuItem("Təkrarla", Selector(("redo:")), "Z"),
            .separator(),
            NSMenuItem("Kəs", #selector(NSText.cut), "x"),
            NSMenuItem("Kopyala", #selector(NSText.copy(_:)), "c"),
            NSMenuItem("Yapışdır", #selector(NSText.paste), "v"),
            NSMenuItem("Hamısını seç", #selector(NSText.selectAll), "a"),
        ])
        bar.add("Görünüş", [
            NSMenuItem("Xəritə seçimi", #selector(openHome), "0", target: self, modifiers: [.command, .shift]),
            NSMenuItem("Geri", #selector(WKWebView.goBack(_:)), "["),
            NSMenuItem("İrəli", #selector(WKWebView.goForward(_:)), "]"),
            NSMenuItem("Yenilə", #selector(WKWebView.reload(_:)), "r"),
            .separator(),
            NSMenuItem("Böyüt", #selector(zoomIn), "+", target: self),
            NSMenuItem("Kiçilt", #selector(zoomOut), "-", target: self),
            NSMenuItem("Əsl ölçü", #selector(resetZoom), "0", target: self),
            .separator(),
            fullScreen,
        ])
        NSApp.windowsMenu = bar.add("Pəncərə", [
            NSMenuItem("Yığ", #selector(NSWindow.performMiniaturize), "m"),
            NSMenuItem("Bağla", #selector(NSWindow.performClose), "w"),
        ])
        return bar
    }
}

extension NSColor {
    /// --sign in src/styles/tokens.css, until the page tells its own colour.
    static let sign = NSColor(name: nil) { appearance in
        appearance.bestMatch(from: [.aqua, .darkAqua]) == .darkAqua
            ? NSColor(srgbRed: 0, green: 0x3D / 255, blue: 0x2D / 255, alpha: 1)
            : NSColor(srgbRed: 0, green: 0x57 / 255, blue: 0x3F / 255, alpha: 1)
    }
}

extension NSMenuItem {
    convenience init(
        _ title: String, _ action: Selector, _ key: String = "", target: AnyObject? = nil,
        modifiers: NSEvent.ModifierFlags? = nil
    ) {
        self.init(title: title, action: action, keyEquivalent: key)
        self.target = target
        if let modifiers { keyEquivalentModifierMask = modifiers }
    }
}

extension NSMenu {
    @discardableResult
    func add(_ title: String, _ items: [NSMenuItem]) -> NSMenu {
        let menu = NSMenu(title: title)
        menu.items = items
        addItem(withTitle: title, action: nil, keyEquivalent: "").submenu = menu
        return menu
    }
}

let app = App()
NSApplication.shared.delegate = app
NSApplication.shared.run()
