import { Router } from "express";
import { createMessage } from "../controllers/publicController.js";

const router = Router();

router.post("/", createMessage);

export default router;
