/// Shared by the Mac app and the iPhone app.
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
