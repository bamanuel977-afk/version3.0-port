const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const HOST = "localhost";
const PUBLIC_DIR = path.join(__dirname, "public");
const MESSAGES_FILE = path.join(__dirname, "contact-messages.json");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
  });
  res.end(JSON.stringify(payload));
}

function saveContactMessage(entry) {
  let existing = [];
  try {
    if (fs.existsSync(MESSAGES_FILE)) {
      existing = JSON.parse(fs.readFileSync(MESSAGES_FILE, "utf-8"));
    }
  } catch (_) {
    existing = [];
  }
  existing.push(entry);
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(existing, null, 2), "utf-8");
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];

  // Health check API
  if (req.method === "GET" && urlPath === "/api/health") {
    return sendJson(res, 200, {
      status: "ok",
      app: "NEXORA Portfolio",
      timestamp: new Date().toISOString(),
    });
  }

  // Contact Form API
  if (req.method === "POST" && urlPath === "/api/contact") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
      if (body.length > 1e6) req.socket.destroy();
    });
    req.on("end", () => {
      try {
        const data = JSON.parse(body || "{}");
        const name = String(data.name || "").trim();
        const email = String(data.email || "").trim();
        const subject = String(data.subject || "Portfolio Inquiry").trim();
        const message = String(data.message || "").trim();

        if (!name || !email || !message) {
          return sendJson(res, 400, {
            success: false,
            error: "Please fill in your name, email, and message.",
          });
        }

        const record = {
          id: Date.now(),
          name,
          email,
          subject,
          message,
          receivedAt: new Date().toISOString(),
        };

        saveContactMessage(record);
        console.log(
          `[NEXORA Contact] New message from ${name} <${email}>: ${subject}`,
        );

        return sendJson(res, 200, {
          success: true,
          message: "Message received! Thank you for reaching out.",
        });
      } catch (err) {
        return sendJson(res, 400, {
          success: false,
          error: "Invalid request payload.",
        });
      }
    });
    return;
  }

  // Static file serving
  let safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, "");
  if (safePath === "/" || safePath === "\\" || safePath === "") {
    safePath = "index.html";
  }

  let filePath = path.join(PUBLIC_DIR, safePath);
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, { "Content-Type": "text/plain" });
    return res.end("Forbidden");
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // Fallback to index.html for SPA-style routes
      filePath = path.join(PUBLIC_DIR, "index.html");
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    fs.readFile(filePath, (readErr, content) => {
      if (readErr) {
        res.writeHead(500, { "Content-Type": "text/plain" });
        return res.end("Internal Server Error");
      }
      res.writeHead(200, { "Content-Type": contentType });
      res.end(content);
    });
  });
});

server.listen(PORT, HOST, () => {
  console.log("");
  console.log("====================================================");
  console.log("  NEXORA - 3D Interactive Developer Portfolio");
  console.log(`  Running locally at: http://${HOST}:${PORT}`);
  console.log("  Press Ctrl+C to stop the server");
  console.log("====================================================");
  console.log("");
});
