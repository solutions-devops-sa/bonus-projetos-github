"""
Serviço HTTP mínimo para laboratório de DevOps/SRE (Trilha 03).
Expõe /health (liveness), /ready (readiness) e logs estruturados em JSON.
"""

from http.server import BaseHTTPRequestHandler, HTTPServer
import json
import os
import time

PORT = int(os.environ.get("PORT", "8080"))
APP_VERSION = os.environ.get("APP_VERSION", "0.1.0-lab")
START_TIME = time.time()


def log_json(level: str, event: str, **extra) -> None:
    payload = {
        "timestamp": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "level": level,
        "event": event,
        "version": APP_VERSION,
        **extra,
    }
    print(json.dumps(payload), flush=True)


class LabHandler(BaseHTTPRequestHandler):
    def _send_json(self, status_code: int, body: dict) -> None:
        raw = json.dumps(body).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def log_message(self, format: str, *args) -> None:
        log_json("INFO", "http_request", path=self.path, detail=format % args)

    def do_GET(self) -> None:
        if self.path == "/health":
            self._send_json(
                200,
                {
                    "status": "healthy",
                    "version": APP_VERSION,
                    "uptime_seconds": round(time.time() - START_TIME, 2),
                },
            )
            return

        if self.path == "/ready":
            # Simulação educativa: se SIMULATE_NOT_READY=true, retorna 503
            if os.environ.get("SIMULATE_NOT_READY", "false").lower() == "true":
                self._send_json(503, {"status": "not_ready"})
                return
            self._send_json(200, {"status": "ready"})
            return

        self._send_json(404, {"error": "not_found", "path": self.path})


if __name__ == "__main__":
    log_json("INFO", "server_starting", port=PORT)
    server = HTTPServer(("0.0.0.0", PORT), LabHandler)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        log_json("INFO", "server_stopping")
        server.server_close()
