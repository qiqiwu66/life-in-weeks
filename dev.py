#!/usr/bin/env python3
"""Local preview server with live reload.

    python3 dev.py            # http://localhost:8001
    python3 dev.py 8080       # pick another port

Serves this folder only, on this computer only (127.0.0.1), never caches,
and reloads the open page whenever a file in the folder changes.
Nothing here is needed for the deployed site.
"""
import os
import sys
import time
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.abspath(__file__))
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8001
WATCH = (".html", ".css", ".js")
SNIPPET = b'<script>new EventSource("/__reload").onmessage = () => location.reload();</script>'


def latest_change():
    newest = 0.0
    for dirpath, dirnames, files in os.walk(ROOT):
        dirnames[:] = [d for d in dirnames if not d.startswith(".")]
        for f in files:
            if f.endswith(WATCH):
                newest = max(newest, os.path.getmtime(os.path.join(dirpath, f)))
    return newest


class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_GET(self):
        path = self.path.split("?")[0]
        if path == "/__reload":
            return self.stream_reloads()
        if path in ("/", "/index.html"):
            return self.send_index()
        return super().do_GET()

    def send_index(self):
        with open(os.path.join(ROOT, "index.html"), "rb") as fh:
            html = fh.read().replace(b"</body>", SNIPPET + b"\n</body>", 1)
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(html)))
        self.end_headers()
        self.wfile.write(html)

    def stream_reloads(self):
        self.send_response(200)
        self.send_header("Content-Type", "text/event-stream")
        self.end_headers()
        seen = latest_change()
        try:
            while True:
                time.sleep(0.3)
                now = latest_change()
                if now != seen:
                    self.wfile.write(b"data: reload\n\n")
                    self.wfile.flush()
                    return
                self.wfile.write(b": ping\n\n")  # notice closed tabs
                self.wfile.flush()
        except (BrokenPipeError, ConnectionResetError):
            pass

    def log_message(self, *args):
        pass  # keep the terminal quiet


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", PORT), partial(Handler, directory=ROOT))
    server.daemon_threads = True
    print(f"Previewing at http://localhost:{PORT}  (live reload on, Ctrl+C to stop)")
    server.serve_forever()
