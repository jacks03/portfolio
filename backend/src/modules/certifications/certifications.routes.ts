
import { Router } from "express";
import { getCertificationsController } from "./certifications.controller.js";

const router = Router();

router.get("/", getCertificationsController);

export default router;
