# Místní náhled: obslouží sestavené dist/ a /nahled/ z této složky, posílá CSP jako public/.htaccess
# a na /api/?r=drive/thumb vrátí barevný obdélník místo náhledu z Disku. Spuštění: python3 tests/nahled/server.py
import http.server, os, re, sys, urllib.parse
HERE = os.path.dirname(os.path.abspath(__file__))
DIST = os.path.join(HERE, '..', '..', 'dist')
CSP = re.search(r'Content-Security-Policy "([^"]+)"', open(os.path.join(HERE, '..', '..', 'public', '.htaccess')).read()).group(1)

class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        p = urllib.parse.urlparse(path).path
        if p.startswith('/nahled/'):
            return os.path.join(HERE, p[len('/nahled/'):])
        return os.path.join(DIST, p.lstrip('/'))
    def end_headers(self):
        self.send_header('Content-Security-Policy', CSP)
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()
    def do_GET(self):
        if self.path.startswith('/api/'):
            q = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
            n = sum(map(ord, q.get('id', ['x'])[0])) % 5
            col = ['#0F7B5F', '#2450D8', '#B4410E', '#7A3FB0', '#55607A'][n]
            svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="90" height="160"><rect width="90" height="160" fill="{col}"/><circle cx="45" cy="80" r="22" fill="none" stroke="#fff" stroke-width="4"/></svg>'.encode()
            self.send_response(200); self.send_header('Content-Type', 'image/svg+xml'); self.end_headers(); self.wfile.write(svg)
            return
        super().do_GET()
    def log_message(self, *a): pass

http.server.ThreadingHTTPServer(('127.0.0.1', int(sys.argv[1]) if len(sys.argv) > 1 else 8765), H).serve_forever()
