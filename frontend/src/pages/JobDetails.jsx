import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await API.get(`/jobs/${id}`);
        setJob(res.data);
      } catch (err) {
        alert("Job not found");
        navigate("/jobs");
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  const token = localStorage.getItem("token");
  const user = token ? JSON.parse(atob(token.split(".")[1])) : null;

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-white flex items-center justify-center">
        <p className="text-accent text-xl animate-pulse">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-white">
      {user && <Navbar role={user.role} />}
      
      <div className="p-6 flex justify-center mt-8">
        <div className="bg-surface shadow-2xl rounded-2xl p-8 w-full max-w-2xl border border-accent/30">
          
          <h1 className="text-3xl font-bold mb-2 text-accent">
            {job.title}
          </h1>

          <div className="grid grid-cols-2 gap-4 my-6 text-gray-300 bg-background/50 p-4 rounded-xl border border-accent/10">
            <p><b>Company:</b> <span className="text-white">{job.company}</span></p>
            <p><b>Location:</b> <span className="text-white">{job.location}</span></p>
            <p><b>Stipend:</b> <span className="text-white">₹{job.stipend}</span></p>
            <p><b>Posted By:</b> <span className="text-white">{job.recruiter?.name}</span></p>
          </div>

          <hr className="border-accent/20 my-6" />

          <h2 className="text-xl font-bold mb-3 text-accent">
            Job Description
          </h2>
          <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">
            {job.description}
          </p>

          <div className="mt-8 flex gap-4">
            <button
              onClick={() => navigate("/jobs")}
              className="px-6 py-2 border border-gray-500 text-gray-300 rounded-lg hover:bg-gray-700 transition"
            >
              Back
            </button>
            <button
              onClick={() => navigate(`/apply/${job._id}`)}
              className="flex-1 bg-accent text-black px-6 py-2 rounded-lg font-semibold hover:shadow-[0_0_15px_var(--color-accent)] hover:scale-[1.02] transition-all"
            >
              Apply Now
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default JobDetails;
