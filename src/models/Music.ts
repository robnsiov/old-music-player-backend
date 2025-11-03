import mongoose, { Document, Schema } from "mongoose";

export interface IMusic extends Document {
  title: string;
  artists: string;
  coverUrl: string;
  musicUrl: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

const MusicSchema = new Schema(
  {
    title: { type: String, required: true },
    artists: { type: String, required: true },
    coverUrl: { type: String, required: true },
    musicUrl: { type: String, required: true },
    createdBy: { type: String, required: true },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export default mongoose.model<IMusic>("Music", MusicSchema);
