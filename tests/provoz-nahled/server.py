# Místní náhled Provozu: servíruje ../../provoz a do index.html vloží mock.js (podvržené API, smyšlená data).
# Jen pro lokální kontrolu vzhledu, nenasazuje se. Spuštění: python3 tests/provoz-nahled/server.py [port]
import http.server, os, sys, urllib.parse
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..', '..', 'provoz')
CSP = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'"

class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        p = urllib.parse.urlparse(path).path
        if p.startswith('/nahled/'):
            return os.path.join(HERE, p[len('/nahled/'):])
        return os.path.join(ROOT, p.lstrip('/') or 'index.html')
    def end_headers(self):
        self.send_header('Content-Security-Policy', CSP)
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()
    def do_GET(self):
        p = urllib.parse.urlparse(self.path).path
        if p in ('/', '/index.html'):
            html = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read().replace('<script src="theme.js', '<script src="/nahled/mock.js"></script>\n<script src="theme.js', 1).encode()
            self.send_response(200); self.send_header('Content-Type', 'text/html; charset=utf-8'); self.end_headers(); self.wfile.write(html)
            return
        super().do_GET()
    def log_message(self, *a): pass

http.server.ThreadingHTTPServer(('127.0.0.1', int(sys.argv[1]) if len(sys.argv) > 1 else 8766), H).serve_forever()
