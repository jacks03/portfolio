
import { Router } from "express";

import {
  createContact,
  getContacts,
  getContactById,
  updateContactStatus,
  deleteContact,
} from "./contact.controller.js";

import { authenticateToken } from "../../middlewares/auth.middleware.js";

const router = Router();

// Ruta pública
router.post("/", createContact);

// Protección de todas las rutas siguientes
router.use(authenticateToken);

// Rutas privadas para ADMIN
router.get("/", getContacts);
router.get("/:id", getContactById);
router.patch("/:id/status", updateContactStatus);
router.delete("/:id", deleteContact);

export default router;
