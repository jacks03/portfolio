import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import rateLimit from "express-rate-limit";
import cookieParser from "cookie-parser";
import { csrfProtection } from "./middlewares/csrf.middleware.js";

import { pinoHttp } from "pino-http";
import { env } from "./config/env.js";
import { logger } from "./config/logger.js";

import healthRoutes from "./modules/health/health.routes.js";
import projectsRoutes from "./modules/projects/projects.routes.js";
import skillsRoutes from "./modules/skills/skills.routes.js";
import experienceRoutes from "./modules/experience/experience.routes.js";
import certificationsRoutes from "./modules/certifications/certifications.routes.js";
import contactRoutes from "./modules/contact/contact.routes.js";
import authRoutes from "./modules/auth/auth.routes.js";

import { notFoundMiddleware } from "./middlewares/not-found-middeware.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

const app = express();

// Render funciona detrás de un proxy.
app.set("trust proxy", 1);

app.disable("x-powered-by");

app.use(helmet());

app.use(
  cors({
    origin: env.FRONTEND_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "X-CSRF-Protection"],
  }),
);

app.use(compression());

app.use(express.json({ limit: "1mb" }));

app.use(express.urlencoded({ extended: true, limit: "1mb" }));

app.use(cookieParser());

app.use(
  pinoHttp({
    logger,
    autoLogging: true,
  }),
);

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: "LOGIN_RATE_LIMIT_EXCEEDED",
      message:
        "Demasiados intentos de inicio de sesión. Intenta nuevamente más tarde.",
    },
  },
});

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: "RATE_LIMIT_EXCEEDED",
      message: "Demasiadas solicitudes. Intenta nuevamente más tarde.",
    },
  },
});

app.use("/api", apiLimiter);

app.use("/api/v1/auth/login", loginLimiter);

app.use("/api", csrfProtection);

app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "Bienvenido a Kjaris Portfolio API",
    documentation: "/api/v1/health",
  });
});

app.use("/api/v1/health", healthRoutes);

app.use("/api/v1/projects", projectsRoutes);

app.use("/api/v1/skills", skillsRoutes);

app.use("/api/v1/experience", experienceRoutes);

app.use("/api/v1/certifications", certificationsRoutes);

app.use("/api/v1/contact", contactRoutes);

app.use("/api/v1/auth", authRoutes);

app.use(notFoundMiddleware);

app.use(errorMiddleware);

export default app;
