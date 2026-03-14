import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import rateLimit from "express-rate-limit";
import { connectDB } from "./config/db.js";
import journalRoutes from "./routes/journalRoutes.js";
import { connectRedis } from "./config/redis.js";
import { errorHandler } from "./middleware/errorHandler.js";

dotenv.config();

const app = express();

const analyzeLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: "Too many analysis requests. Please try later.",
});

app.use(cors());
app.use(express.json());
app.use("/api/journal/analyze", analyzeLimiter);
app.use("/api/journal", journalRoutes);
app.use(errorHandler);

app.get("/", (req, res) => {
  res.json({ message: "AI Journal API running" });
});

app.get("/health", (req, res) => {
  console.log("HEALTH ENDPOINT HIT");
  res.json({
    message: "HEALTH ROUTE WORKING",
  });
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

connectDB();
connectRedis();
