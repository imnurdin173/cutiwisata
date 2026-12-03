import express from "express";
import type { Request, Response, NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env.js";
import cookieParser from "cookie-parser";
import { mountRouter } from "./utils/routeRegistry.js";
import healthRouter from "./routes/health.routes";
import apindexRouter from "./routes/apindex.routes";
import authRouter from "./routes/auth.routes.js"

const app = express();

app.use(express.json());
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors({ origin: env.corsOrigin, credentials: true }));
app.use(express.json({ limit: "2mb" }));
app.use(cookieParser());
app.use(morgan(env.nodeEnv === "development" ? "dev" : "combined"));

//directory katalog /api/ taruh disini yak
if (env.nodeEnv === "development") {
    mountRouter(app, "/", "Katalog API", apindexRouter);
}

// mountRouter(app, "/api/health", "API Health", healthRouter);
mountRouter(app, "/api/auth", "Otentikasi", authRouter)

// 404
app.use((_req: Request, res: Response) => {
  res.status(404).json({ message: "Route tidak ditemukan" });
});

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({ message: "Terjadi kesalahan pada server" });
});

export default app;