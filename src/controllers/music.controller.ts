import { Request, Response } from "express";
import Music from "../models/Music";

interface AuthRequest extends Request {
  user?: any;
}

// Admin: Create
export const createMusic = async (req: AuthRequest, res: Response) => {
  const { title, artists, coverUrl, musicUrl, createdBy } = req.body;
  const music = await Music.create({
    title,
    artists,
    coverUrl,
    musicUrl,
    createdBy,
  });
  res.status(201).json(music);
};

// Admin: Get All (with details)
export const getAllMusicAdmin = async (req: AuthRequest, res: Response) => {
  const musics = await Music.find().sort({ createdAt: -1 });
  res.json(musics);
};

// Public: Get All (no auth)
export const getAllMusicPublic = async (req: Request, res: Response) => {
  const musics = await Music.find()
    .select("title artists coverUrl createdAt")
    .sort({ createdAt: -1 });
  res.json(musics);
};

// Admin: Update
export const updateMusic = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const music = await Music.findByIdAndUpdate(id, req.body, { new: true });
  if (!music) return res.status(404).json({ message: "Music not found" });
  res.json(music);
};

// Admin: Delete
export const deleteMusic = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const music = await Music.findByIdAndDelete(id);
  if (!music) return res.status(404).json({ message: "Music not found" });
  res.json({ message: "Music deleted" });
};
