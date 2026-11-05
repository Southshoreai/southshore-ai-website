import express from "express";
import { createServer } from "http";
import { readFile } from "node:fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "script-src 'self' https://tally.so https://forge.butterfly-effect.dev https://maps.googleapis.com https://maps.gstatic.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: https:",
  "connect-src 'self' https://forge.butterfly-effect.dev https://maps.googleapis.com https://maps.gstatic.com",
  "frame-src https://tally.so",
  "media-src 'self'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "upgrade-insecure-requests",
].join("; ");

const routeMetadataUrls = new Map([
  ["/services", "https://www.southshore.ai/services"],
  ["/togetha", "https://www.southshore.ai/togetha"],
  ["/work", "https://www.southshore.ai/work"],
  ["/safety-and-trust", "https://www.southshore.ai/safety-and-trust"],
]);
const routePreviewImages = new Map([
  ["/services", "https://www.southshore.ai/linkedin-featured-covers/01-south-shore-ai-services.png"],
  ["/togetha", "https://www.southshore.ai/linkedin-featured-covers/02-togetha-overview.png"],
  ["/safety-and-trust", "https://www.southshore.ai/linkedin-featured-covers/03-togetha-safety-privacy.png"],
]);

async function startServer() {
  const app = express();
  const server = createServer(app);
  const staticPath = path.resolve(__dirname, "public");
  const indexHtmlPath = path.join(staticPath, "index.html");
  const indexHtml = await readFile(indexHtmlPath, "utf8");

  app.disable("x-powered-by");
  app.use((_req, res, next) => {
    res.set({
      "Content-Security-Policy": contentSecurityPolicy,
      "Cross-Origin-Opener-Policy": "same-origin-allow-popups",
      "Permissions-Policy": "camera=(), geolocation=(), microphone=(), payment=(), usb=()",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Strict-Transport-Security": "max-age=31536000",
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
      "X-Permitted-Cross-Domain-Policies": "none",
    });
    next();
  });

  app.use(express.static(staticPath));

  app.get(["/resources", "/resources/"], (_req, res) => {
    res.sendFile(path.join(staticPath, "resources", "index.html"));
  });

  app.get(["/resources/muse", "/resources/muse/"], (_req, res) => {
    res.sendFile(path.join(staticPath, "resources", "muse", "index.html"));
  });

  app.get("*", (req, res) => {
    const requestedPath = req.path.endsWith("/") ? req.path.slice(0, -1) : req.path;
    const metadataUrl = routeMetadataUrls.get(requestedPath);
    const previewImageUrl = routePreviewImages.get(requestedPath);

    if (metadataUrl) {
      let html = indexHtml
        .replace('<link rel="canonical" href="https://www.southshore.ai/" />', `<link rel="canonical" href="${metadataUrl}" />`)
        .replace('<meta property="og:url" content="https://www.southshore.ai/" />', `<meta property="og:url" content="${metadataUrl}" />`);
      if (previewImageUrl) {
        html = html.replace("</head>", `    <meta property="og:image" content="${previewImageUrl}" />\n  </head>`);
      }
      res.type("html").send(html);
      return;
    }

    res.sendFile(indexHtmlPath);
  });

  const port = process.env.PORT || 3000;
  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
