import { Router } from "express";
import requireAuth from "../middleware/authMiddleware.js";
import requireAdmin from "../middleware/adminMiddleware.js";
import {
  getContent,
  getPhotos,
  getMessages,
  getDonations,
  listUsers,
  updateContent,
  updateMessageStatus,
  updateDonationStatus,
  updatePhotos,
  updateUser,
} from "../controllers/adminController.js";

const router = Router();

router.use(requireAuth, requireAdmin);

router.get("/users", listUsers);
router.patch("/users/:id", updateUser);
router.get("/content", getContent);
router.put("/content", updateContent);
router.get("/photos", getPhotos);
router.put("/photos", updatePhotos);
router.get("/messages", getMessages);
router.patch("/messages/:id/status", updateMessageStatus);
router.get("/donations", getDonations);
router.patch("/donations/:id/status", updateDonationStatus);

export default router;
