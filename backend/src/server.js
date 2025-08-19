import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import podcastRoutes from "./routes/podcastRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// ✅ Define test route directly on `app`
app.get("/test", (req, res) => {
  res.status(200).json({ message: "Test route is working!" });
});
app.use('/uploads', express.static('uploads')); // serve audio/thumbnail
app.use('/api/v1/auth', authRoutes);
app.use("/api/v1/podcast", podcastRoutes);
app.use("/api/v1/category", categoryRoutes);
app.use('/api/v1/user', userRoutes);
app.use('/api/v1/comment', commentRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
