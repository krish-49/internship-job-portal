import Job from "../models/Job.js";

// Recruiter posts job
export const createJob = async (req, res) => {
  const job = await Job.create({
    ...req.body,
    recruiter: req.user._id
  });

  res.status(201).json(job);
};

// Get approved jobs (Students)
export const getJobs = async (req, res) => {
  const jobs = await Job.find({ approved: true })
    .populate("recruiter", "name email");

  res.json(jobs);
};

// Admin: pending jobs
export const getPendingJobs = async (req, res) => {
  const jobs = await Job.find({ approved: false });
  res.json(jobs);
};

// Admin approve
export const approveJob = async (req, res) => {
  const job = await Job.findById(req.params.id);

  job.approved = true;
  await job.save();

  res.json({ message: "Job approved" });
};

export const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate("recruiter", "name email");
    
      if(!job){
        return res.status(404).json({ message: "Job not found" });
      }

      res.json(job);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get jobs posted by recruiter
export const getMyJobs = async (req, res) => {

  try {

    const jobs = await Job.find({
      recruiter: req.user._id
    });

    res.json(jobs);

  } catch {
    res.status(500).json({ message: "Failed" });
  }
};
