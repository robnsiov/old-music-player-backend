import { Router } from "express";
import multer from "multer";
import { uploadFile } from "../controllers/upload.controller";
import { adminOnly, protect } from "../middleware/auth.middleware";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB
  fileFilter: (req, file, cb) => {
    const allowed = [
      "image/jpeg",
      "image/png",
      "image/jpg",
      "audio/mpeg",
      "audio/mp3",
      "audio/wav",
    ];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Invalid file type. Only images and MP3/WAV allowed."));
    }
  },
});

const router = Router();

router.post("/file", protect, adminOnly, upload.single("file"), uploadFile);

export default router;
