import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";





// import jobRoutes from "./routes/jobRoutes.js";
// import applicationRoutes from "./routes/applicationRoutes.js";

dotenv.config();

const app = express();

app.use("/uploads", express.static("uploads"));
// Middleware
app.use(express.json());
app.use(cors());
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);
// Routes
app.use("/api/auth", authRoutes);
app.use("/uploads", express.static("uploads"));

// app.use("/api/jobs", jobRoutes);
// app.use("/api/applications", applicationRoutes);

// DB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
