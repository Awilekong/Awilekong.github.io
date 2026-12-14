"""Print the English CV or render a private document supplied over stdin."""

import os
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
from threading import Thread


ROOT = Path(__file__).resolve().parents[1]
EXPORT = ROOT / "out"
ENGLISH = "Pengwei-Zhang-CV.pdf"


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


def render_pdf(directory, route):
    chrome = chrome_path()
    handler = partial(QuietHandler, directory=str(directory))
    with tempfile.TemporaryDirectory() as tmp, ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            target = Path(tmp) / "document.pdf"
            subprocess.run([
                chrome, "--headless", "--no-first-run", "--disable-extensions",
                "--disable-background-networking",
                f"--user-data-dir={tmp}/profile", "--no-pdf-header-footer",
                f"--print-to-pdf={target}", f"http://127.0.0.1:{server.server_port}/{route}",
            ], check=True, timeout=90, stdout=subprocess.DEVNULL)
            data = target.read_bytes()
            if not data.startswith(b"%PDF-"):
                raise RuntimeError("Chrome did not produce a PDF")
            return data
        finally:
            server.shutdown()


if __name__ == "__main__":
    if sys.argv[1:] == ["--private"]:
        # Only the ephemeral, loopback-only print server sees the unlocked markup.
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            (folder / "_next").symlink_to(EXPORT / "_next", target_is_directory=True)
            (folder / "index.html").write_bytes(sys.stdin.buffer.read())
            sys.stdout.buffer.write(render_pdf(folder, ""))
    else:
        if not (EXPORT / "cv" / "index.html").is_file():
            raise SystemExit("Build the GitHub Pages site before printing.")
        if not (EXPORT / "downloads" / "resume.bin").is_file():
            raise SystemExit("Missing protected résumé. Run npm run resume:pack.")
        for old_path in ("downloads/Zhang-Pengwei-Resume-ZH.pdf", "resume-portrait.jpg"):
            if (EXPORT / old_path).exists():
                raise SystemExit(f"Refusing to publish an unprotected asset: {old_path}")
        data = render_pdf(EXPORT, "cv/")
        for destination in (EXPORT / "downloads", ROOT / "public" / "downloads"):
            destination.mkdir(parents=True, exist_ok=True)
            (destination / ENGLISH).write_bytes(data)
