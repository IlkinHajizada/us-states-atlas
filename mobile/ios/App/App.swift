/// The atlas on iPhone and iPad: one web view that shows the built site from files inside the app,
/// so it needs neither a server nor the internet. Built by scripts/build-ios-app.sh.
import AVFAudio
import UIKit
import WebKit

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
    func application(
        _ application: UIApplication,
        didFinishLaunchingWithOptions options: [UIApplication.LaunchOptionsKey: Any]?
    ) -> Bool {
        // The buttons that read a name aloud should be heard on a silenced phone, too.
        try? AVAudioSession.sharedInstance().setCategory(.playback, options: .duckOthers)
        return true
    }
}

final class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options: UIScene.ConnectionOptions) {
        guard let scene = scene as? UIWindowScene else { return }
        window = UIWindow(windowScene: scene)
        window?.rootViewController = AtlasViewController()
        window?.makeKeyAndVisible()
    }
}

final class AtlasViewController: UIViewController, WKNavigationDelegate, WKUIDelegate {
    private static let lastPage = "lastPage"
    private var webView: WKWebView!
    private var watchers: [NSKeyValueObservation] = []

    /// White on the green or blue of the sign.
    override var preferredStatusBarStyle: UIStatusBarStyle { .lightContent }

    override func viewDidLoad() {
        super.viewDidLoad()
        let configuration = WKWebViewConfiguration()
        configuration.setURLSchemeHandler(SiteFiles(), forURLScheme: SiteFiles.scheme)
        webView = WKWebView(frame: .zero, configuration: configuration)
        webView.navigationDelegate = self
        webView.uiDelegate = self
        webView.allowsBackForwardNavigationGestures = true
        webView.allowsLinkPreview = false
        // Without these the screen flashes white before the first page.
        webView.isOpaque = false
        webView.backgroundColor = .clear
        paint(.sign)

        webView.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(webView)
        NSLayoutConstraint.activate([
            webView.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor),
            webView.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            webView.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            webView.trailingAnchor.constraint(equalTo: view.trailingAnchor),
        ])

        watchers = [
            webView.observe(\.themeColor) { [weak self] webView, _ in
                MainActor.assumeIsolated { self?.paint(webView.themeColor ?? .sign) }
            },
            // Opens next time where the reader stopped, which also keeps the language.
            webView.observe(\.url) { webView, _ in
                MainActor.assumeIsolated { UserDefaults.standard.set(webView.url?.absoluteString, forKey: Self.lastPage) }
            },
        ]
        let last = UserDefaults.standard.string(forKey: Self.lastPage).flatMap(URL.init)
        webView.load(URLRequest(url: last?.scheme == SiteFiles.scheme ? last! : SiteFiles.home))
    }

    /// The status bar continues the sign at the top of the page: green for the US, blue for Europe.
    private func paint(_ color: UIColor) {
        view.backgroundColor = color
        webView.underPageBackgroundColor = color
    }

    // MARK: Links

    /// Pages of the atlas open here; sources and licences open in the default browser.
    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction) async -> WKNavigationActionPolicy {
        guard let url = action.request.url, url.scheme != SiteFiles.scheme, url.scheme != "about" else { return .allow }
        await UIApplication.shared.open(url)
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

    /// iOS may end the page's process while the app is in the background, which leaves an empty screen.
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        webView.reload()
    }
}

extension UIColor {
    /// --sign in src/styles/tokens.css, until the page tells its own colour.
    static let sign = UIColor(named: "Sign")!
}
