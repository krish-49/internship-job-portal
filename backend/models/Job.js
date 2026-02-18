import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },

    company: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    location: String,

    stipend: Number,

    recruiter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },

    approved: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

export default mongoose.model("Job", jobSchema);
