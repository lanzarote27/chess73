import Cocoa
import WebKit
// El juego va dentro de la app y se sirve con un esquema propio (c73://)
final class Files: NSObject, WKURLSchemeHandler {
  func webView(_ w: WKWebView, start t: WKURLSchemeTask) {
    guard let u = t.request.url, let base = Bundle.main.resourceURL else { return }
    let name = u.lastPathComponent, ok = ["index.html", "stockfish.js", "icon.png"].contains(name)
    let mime = name.hasSuffix(".js") ? "text/javascript" : name.hasSuffix(".png") ? "image/png" : "text/html"
    let d = ok ? try? Data(contentsOf: base.appendingPathComponent(name)) : nil
    t.didReceive(HTTPURLResponse(url: u, statusCode: d == nil ? 404 : 200, httpVersion: "HTTP/1.1", headerFields: ["Content-Type": mime + "; charset=utf-8", "Access-Control-Allow-Origin": "*"])!)
    t.didReceive(d ?? Data()); t.didFinish()
  }
  func webView(_ w: WKWebView, stop t: WKURLSchemeTask) {}
}
final class App: NSObject, NSApplicationDelegate, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
  var win: NSWindow!, web: WKWebView!
  func applicationDidFinishLaunching(_ n: Notification) {
    let c = WKWebViewConfiguration(); c.setURLSchemeHandler(Files(), forURLScheme: "c73"); c.userContentController.add(self, name: "c73")
    if #available(macOS 12.3, *) { c.preferences.isElementFullscreenEnabled = true }
    web = WKWebView(frame: .zero, configuration: c); web.navigationDelegate = self; web.uiDelegate = self
    win = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 1180, height: 800), styleMask: [.titled, .closable, .miniaturizable, .resizable], backing: .buffered, defer: false)
    win.title = "Chess 73"; win.backgroundColor = .black; win.minSize = NSSize(width: 400, height: 640); win.contentView = web; win.center(); win.setFrameAutosaveName("main"); win.makeKeyAndOrderFront(nil)
    web.load(URLRequest(url: URL(string: "c73://app/index.html")!)); NSApp.activate(ignoringOtherApps: true)
    if CommandLine.arguments.contains("--selftest") { DispatchQueue.main.asyncAfter(deadline: .now() + 25) { self.web.evaluateJavaScript("C73.state()") { r, e in print("SELFTEST", r ?? "nil", e.map { "\($0)" } ?? ""); fflush(stdout); exit(r == nil ? 1 : 0) } } }
  }
  func applicationShouldTerminateAfterLastWindowClosed(_ a: NSApplication) -> Bool { true }
  func userContentController(_ u: WKUserContentController, didReceive m: WKScriptMessage) { if m.body as? String == "exit" { NSApp.terminate(nil) } }
  func webView(_ w: WKWebView, decidePolicyFor a: WKNavigationAction, decisionHandler h: @escaping (WKNavigationActionPolicy) -> Void) {
    guard let u = a.request.url, u.scheme == "https", a.targetFrame?.isMainFrame ?? true else { return h(.allow) }
    NSWorkspace.shared.open(u); h(.cancel)
  }
}
let app = NSApplication.shared, d = App(); app.delegate = d; app.setActivationPolicy(.regular)
let bar = NSMenu()
func menu(_ t: String, _ items: [(String, Selector, String)]) { let i = NSMenuItem(), m = NSMenu(title: t); for x in items { m.addItem(withTitle: x.0, action: x.1, keyEquivalent: x.2) }; i.submenu = m; bar.addItem(i) }
menu("Chess 73", [("Salir de Chess 73", #selector(NSApplication.terminate(_:)), "q")])
menu("Edición", [("Cortar", #selector(NSText.cut(_:)), "x"), ("Copiar", #selector(NSText.copy(_:)), "c"), ("Pegar", #selector(NSText.paste(_:)), "v"), ("Seleccionar todo", #selector(NSText.selectAll(_:)), "a")])
menu("Ventana", [("Pantalla completa", #selector(NSWindow.toggleFullScreen(_:)), "f"), ("Minimizar", #selector(NSWindow.performMiniaturize(_:)), "m")])
app.mainMenu = bar; app.run()
