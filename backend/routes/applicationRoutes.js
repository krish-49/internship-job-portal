import express from "express";

import { applyJob, getApplicationsByJob } 
  from "../controllers/applicationController.js";

import { protect } from "../middleware/auth.js";
import authorize from "../middleware/role.js";

import upload from "../middleware/upload.js";

const router = express.Router();

// Student apply
router.post(
  "/",
  protect,
  upload.single("resume"),
  applyJob
);

// Admin/Recruiter view applicants
router.get(
  "/job/:jobId",
  protect,
  authorize("admin", "recruiter"),
  getApplicationsByJob
);

export default router;
