import { Router } from "express";

import {
  getExperiencesController,
  getAllExperiences,
  getExperience,
  createExperience,
  updateExperience,
  deleteExperience,
} from "./experience.controller.js";

import { authenticateToken } from "../../middlewares/auth.middleware.js";

const router = Router();

// Rutas públicas
router.get("/", getExperiencesController);

// Rutas protegidas para administrador
router.get("/admin/all", authenticateToken, getAllExperiences);
router.get("/:id", authenticateToken, getExperience);
router.post("/", authenticateToken, createExperience);
router.patch("/:id", authenticateToken, updateExperience);
router.delete("/:id", authenticateToken, deleteExperience);

export default router;