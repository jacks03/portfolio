
import { Router } from "express";

import {
  getCertificationsController,
  getAllCertifications,
  getCertification,
  createCertification,
  updateCertification,
  deleteCertification,
} from "./certifications.controller.js";

import { authenticateToken } from "../../middlewares/auth.middleware.js";

const router = Router();

// Rutas públicas
router.get("/", getCertificationsController);

// Rutas protegidas para administrador
router.get("/admin/all", authenticateToken, getAllCertifications);
router.get("/:id", authenticateToken, getCertification);
router.post("/", authenticateToken, createCertification);
router.patch("/:id", authenticateToken, updateCertification);
router.delete("/:id", authenticateToken, deleteCertification);

export default router;
