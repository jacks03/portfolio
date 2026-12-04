
import { Router } from "express";

import {
  getProjects,
  getAllProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
} from "./projects.controller.js";

import { authenticateToken } from "../../middlewares/auth.middleware.js";

const router = Router();

// Rutas públicas
router.get("/", getProjects);

// Rutas protegidas para administradores
router.get("/admin", authenticateToken, getAllProjects);
router.get("/admin/:id", authenticateToken, getProject);
router.post("/", authenticateToken, createProject);
router.patch("/:id", authenticateToken, updateProject);
router.delete("/:id", authenticateToken, deleteProject);

export default router;
