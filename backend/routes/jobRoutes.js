import express from "express";

import {
  createJob,
  getJobs,
  getPendingJobs,
  approveJob,
  getJobById,
  getMyJobs
} from "../controllers/jobController.js";

import { protect } from "../middleware/auth.js";
import authorize from "../middleware/role.js";

const router = express.Router();

// Recruiter posts job
router.post(
  "/",
  protect,
  authorize("recruiter"),
  createJob
);

// Students see approved jobs
router.get("/", getJobs);

router.get(
  "/my",
  protect,
  authorize("recruiter"),
  getMyJobs
);
// Get job details
router.get("/:id", getJobById);



// Admin sees pending jobs
router.get(
  "/pending",
  protect,
  authorize("admin"),
  getPendingJobs
);

// Admin approves job
router.put(
  "/approve/:id",
  protect,
  authorize("admin"),
  approveJob
);

export default router;
