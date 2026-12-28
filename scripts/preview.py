"""Local preview that always shows the latest files: python3 scripts/preview.py [port]

Python's own http.server sends no caching rules, so browsers may keep showing old saved copies of a page.
"""
import functools
import http.server
import pathlib
import sys


class Preview(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        del self.headers["If-Modified-Since"]  # always send the file, never "not modified"
        return super().send_head()

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        if self.path.split("?")[0].endswith(("/", ".html")):
            self.send_header("Clear-Site-Data", '"cache"')  # drop copies saved earlier
        super().end_headers()


class Server(http.server.ThreadingHTTPServer):
    request_queue_size = 128  # the default of 5 drops files when a page loads many at once


port = int(sys.argv[1]) if len(sys.argv) > 1 else 4321
root = pathlib.Path(__file__).resolve().parent.parent
print(f"Preview: http://127.0.0.1:{port}", flush=True)
Server(("127.0.0.1", port), functools.partial(Preview, directory=str(root))).serve_forever()
