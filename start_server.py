#!/usr/bin/env python3
"""
Local + Network Dev Server for Kavinraj K's Portfolio.
Binds to 0.0.0.0 so both this laptop and devices on the same Wi-Fi / hotspot can view it.
"""

import functools
import http.server
import os
import socket
import socketserver
import webbrowser
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
START_PORT = int(os.environ.get("PORT", "8000"))
MAX_PORT_TRIES = 20


def get_lan_ip() -> str:
    """Detect the active local Wi-Fi / Ethernet / hotspot IPv4 address."""
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
            s.connect(("8.8.8.8", 80))
            return s.getsockname()[0]
    except OSError:
        try:
            hostname_ip = socket.gethostbyname(socket.gethostname())
            if hostname_ip and not hostname_ip.startswith("127."):
                return hostname_ip
        except OSError:
            pass
    return "127.0.0.1"


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    """Serves files from BASE_DIR without stale browser caching during edits."""

    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-store, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def log_message(self, format: str, *args) -> None:
        print(f"  [HTTP] {self.address_string()} - {format % args}")


class ReusableTCPServer(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


def find_server(port: int):
    handler = functools.partial(NoCacheHandler, directory=str(BASE_DIR))
    for p in range(port, port + MAX_PORT_TRIES):
        try:
            httpd = ReusableTCPServer(("0.0.0.0", p), handler)
            return httpd, p
        except OSError:
            continue
    raise RuntimeError(f"No free port found between {port} and {port + MAX_PORT_TRIES - 1}.")


def main() -> None:
    os.chdir(BASE_DIR)
    httpd, port = find_server(START_PORT)
    lan_ip = get_lan_ip()
    local_url = f"http://localhost:{port}"
    network_url = f"http://{lan_ip}:{port}"

    print()
    print("=" * 58)
    print("  Kavinraj K — Portfolio Server is LIVE")
    print("=" * 58)
    print(f"  Folder      : {BASE_DIR}")
    print(f"  Local URL   : {local_url}")
    if lan_ip != "127.0.0.1":
        print(f"  Network URL : {network_url}")
        print("                (Open on phone / laptop on same Wi-Fi or hotspot)")
    else:
        print("  Network URL : Not connected to Wi-Fi/hotspot yet")
    print()
    if not (BASE_DIR / "assets" / "profile.jpg").exists():
        print("  Tip: Drop your photo at assets/profile.jpg and refresh!")
    print("  Press Ctrl + C to stop the server.")
    print("=" * 58)
    print()

    if os.environ.get("NO_BROWSER") != "1":
        try:
            webbrowser.open(local_url)
        except Exception:
            pass

    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped cleanly.")
    finally:
        httpd.server_close()


if __name__ == "__main__":
    main()
