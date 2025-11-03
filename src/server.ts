import dotenv from "dotenv";
import express from "express";
import connectDB from "./config/db";
import { globalErrors } from "./middleware/globalErrors.middleware";
import { notFound } from "./middleware/notFound.middleware";
import authRoutes from "./routes/auth.routes";
import musicRoutes from "./routes/music.routes";
import uploadRoutes from "./routes/upload.routes";

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/music", musicRoutes);
app.use("/api/upload", uploadRoutes);

app.use(notFound);
app.use(globalErrors);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
