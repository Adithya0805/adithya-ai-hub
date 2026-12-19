import express from "express";
import type { Request, Response, NextFunction } from "express";
import type { VercelRequest, VercelResponse } from "@vercel/node";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

import atsScanHandler from "./api/ats-scan.ts";
import notifyHandler from "./api/notify.ts";
import resumeOptimizeHandler from "./api/resume-optimize.ts";
import sendNewsletterHandler from "./api/send-newsletter.ts";
import subscribeHandler from "./api/subscribe.ts";
import subscribersHandler from "./api/subscribers.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type ApiHandler = (req: VercelRequest, res: VercelResponse) => unknown;

function adapt(handler: ApiHandler) {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(
      handler(req as unknown as VercelRequest, res as unknown as VercelResponse)
    ).catch(next);
  };
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === "production";

  app.use(express.json({ limit: "2mb" }));

  // Mount existing Vercel serverless API handlers
  app.all("/api/ats-scan", adapt(atsScanHandler));
  app.all("/api/notify", adapt(notifyHandler));
  app.all("/api/resume-optimize", adapt(resumeOptimizeHandler));
  app.all("/api/send-newsletter", adapt(sendNewsletterHandler));
  app.all("/api/subscribe", adapt(subscribeHandler));
  app.all("/api/subscribers", adapt(subscribersHandler));

  app.use("/api", (_req, res) => {
    res.status(404).json({ error: "API route not found" });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    const indexPath = path.join(distDir, "index.html");

    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.use((req, res, next) => {
        if (req.method !== "GET" || req.path.startsWith("/api/")) {
          return next();
        }
        res.sendFile(indexPath);
      });
    } else {
      console.warn("dist/ directory not found. Run `npm run build` first.");
    }
  }

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error("Server error:", err);
    if (!res.headersSent) {
      res.status(500).json({ error: err?.message || "Internal server error" });
    }
  });

  app.listen(port, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
