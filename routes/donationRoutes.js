import { Router } from "express";
import { createDonation } from "../controllers/publicController.js";

const router = Router();

router.post("/", createDonation);

export default router;
