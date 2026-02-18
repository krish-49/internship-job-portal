import Application from "../models/Application.js";

// Apply for job
export const applyJob = async (req, res) => {

  try {

    // Prevent duplicate application
    const exists = await Application.findOne({
      student: req.user._id,
      job: req.body.jobId
    });

    if (exists) {
      return res.status(400).json({
        message: "Already applied"
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "No resume uploaded"
      });
    }

    const application = await Application.create({

      student: req.user._id,
      job: req.body.jobId,
      resumeURL: req.file.path

    });

    res.status(201).json(application);

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Apply failed"
    });
  }
};


// Get applicants for a job
export const getApplicationsByJob = async (req, res) => {

  try {

    const apps = await Application.find({
      job: req.params.jobId
    })
      .populate("student", "name email")
      .populate("job", "title");

    res.json(apps);

  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch"
    });
  }
};
