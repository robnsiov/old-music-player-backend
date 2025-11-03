import { Router } from "express";
import {
  createMusic,
  deleteMusic,
  getAllMusicAdmin,
  getAllMusicPublic,
  updateMusic,
} from "../controllers/music.controller";
import { adminOnly, protect } from "../middleware/auth.middleware";

const router = Router();

// Public
router.get("/public", getAllMusicPublic);

// Admin only
router.use(protect, adminOnly);
router.post("/", createMusic);
router.get("/", getAllMusicAdmin);
router.put("/:id", updateMusic);
router.delete("/:id", deleteMusic);

export default router;
