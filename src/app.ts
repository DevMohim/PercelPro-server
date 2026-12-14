import cors from "cors";
import express from "express";
import { rateLimit } from "express-rate-limit";
import helmet from "helmet";
import morgan from "morgan";
import { getDatabaseStatus } from "./config/db.js";
import { env } from "./config/env.js";
import { errorHandler } from "./core/errors/errorHandler.js";
import { notFoundHandler } from "./core/middleware/notFound.js";
import apiRouter from "./routes/index.js";

const app = express();

app.disable("x-powered-by");

app.use(helmet());
app.use(
  cors({
    origin: env.CORS_ORIGINS.includes("*") ? true : env.CORS_ORIGINS,
    credentials: true,
  }),
);

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

if (!env.isTest) {
  app.use(morgan(env.isProduction ? "combined" : "dev"));
  app.use(
    "/api",
    rateLimit({
      windowMs: 15 * 60 * 1000,
      limit: 300,
      standardHeaders: "draft-8",
      legacyHeaders: false,
    }),
  );
}

app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "Welcome to the PercelPro API",
  });
});

app.get("/health", (_req, res) => {
  const database = getDatabaseStatus();

  res.status(database.connected ? 200 : 503).json({
    success: database.connected,
    message: database.connected ? "Service healthy" : "Database unavailable",
    data: {
      uptime: Math.round(process.uptime()),
      database,
    },
  });
});

app.use("/api/v1", apiRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
