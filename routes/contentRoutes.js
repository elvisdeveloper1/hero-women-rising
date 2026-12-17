import { Router } from "express";
import { getPublicContent } from "../controllers/adminController.js";

const router = Router();

router.get("/", getPublicContent);

export default router;
