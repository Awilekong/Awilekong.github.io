"""Print the two exported CV pages with their own print styles and local fonts."""

import os
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import shutil
import subprocess
import tempfile
from threading import Thread


ROOT = Path(__file__).resolve().parents[1]
EXPORT = ROOT / "out"
DOCUMENTS = {
    "cv": "Pengwei-Zhang-CV.pdf",
    "cv/zh": "Zhang-Pengwei-Resume-ZH.pdf",
}


class QuietHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        # Both documents are rendered on the server. Only text, CSS and fonts are needed.
        self.send_header("Content-Security-Policy", "script-src 'none'; connect-src 'none'")
        super().end_headers()

    def log_message(self, *args):
        pass


def chrome_path():
    candidates = [
        os.environ.get("CHROME_BIN"),
        "google-chrome",
        "chromium",
        "chromium-browser",
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    ]
    for candidate in candidates:
        if candidate and shutil.which(candidate):
            return candidate
    raise SystemExit("Install Chrome/Chromium or set CHROME_BIN to its executable.")


def export_documents():
    chrome = chrome_path()
    for route in DOCUMENTS:
        if not (EXPORT / route / "index.html").is_file():
            raise SystemExit(f"Missing exported page: {route}. Run the GitHub Pages build first.")

    handler = partial(QuietHandler, directory=str(EXPORT))
    with tempfile.TemporaryDirectory() as tmp, ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            for route, name in DOCUMENTS.items():
                target = Path(tmp) / name
                subprocess.run([
                    chrome, "--headless", "--no-first-run", "--disable-extensions",
                    "--disable-background-networking",
                    f"--user-data-dir={tmp}/profile", "--no-pdf-header-footer",
                    f"--print-to-pdf={target}", f"http://127.0.0.1:{server.server_port}/{route}/",
                ], check=True, timeout=90)
                if not target.is_file() or not target.read_bytes().startswith(b"%PDF-"):
                    raise RuntimeError(f"Chrome did not produce {name}")
        finally:
            server.shutdown()

        # The static release and development server use the same generated files.
        for destination in (EXPORT / "downloads", ROOT / "public" / "downloads"):
            destination.mkdir(parents=True, exist_ok=True)
            for name in DOCUMENTS.values():
                shutil.copyfile(Path(tmp) / name, destination / name)


if __name__ == "__main__":
    export_documents()
