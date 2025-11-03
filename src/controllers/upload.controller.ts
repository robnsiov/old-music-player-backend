import { Request, Response } from "express";
import { Readable } from "stream";
import cloudinary from "../config/cloudinary";

interface AuthRequest extends Request {
  user?: any;
}

export const uploadFile = async (req: AuthRequest, res: Response) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  try {
    const stream = Readable.from(req.file.buffer);
    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "music-player",
          access_mode: "public",
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );

      stream.pipe(uploadStream);
    });

    // @ts-ignore
    const secureUrl = result?.secure_url;

    res.json({
      message: "File uploaded successfully",
      url: secureUrl,
    });
  } catch (error: any) {
    console.error("Upload error:", error);
    res.status(500).json({ message: "Upload failed", error: error.message });
  }
};
