
import { Router } from "express";

import {
  getSkillsController,
  getAllSkills,
  getSkill,
  createSkill,
  updateSkill,
  deleteSkill,
} from "./skills.controller.js";

import { authenticateToken } from "../../middlewares/auth.middleware.js";

const router = Router();

// Ruta pública
router.get("/", getSkillsController);

// Rutas protegidas para ADMIN
router.get("/admin", authenticateToken, getAllSkills);
router.get("/admin/:id", authenticateToken, getSkill);
router.post("/", authenticateToken, createSkill);
router.patch("/:id", authenticateToken, updateSkill);
router.delete("/:id", authenticateToken, deleteSkill);

export default router;
