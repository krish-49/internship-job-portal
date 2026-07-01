import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const navigate = useNavigate();

  const applyJob = async (jobId) => {
    try{
      await API.post(`/applications/${jobId}`);
      alert("✅ Applied successfully!");
    } catch(err) {
      alert("❌ Already applied or error");
    }
  };

  useEffect(() => {
    API.get("/jobs").then(res => {
      setJobs(res.data);
    });
  }, []);

  const token = localStorage.getItem("token");
  const user = token ? JSON.parse(atob(token.split(".")[1])) : null;

  return (
    <div className="min-h-screen bg-background text-white">
      {user && <Navbar role={user.role} />}
      
      <div className="p-6 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-accent">
          Available Jobs
        </h1>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {jobs.map(job => (
            <div
              key={job._id}
              className="bg-surface p-5 rounded-xl border border-accent/20 shadow-lg hover:border-accent/60 transition flex flex-col justify-between"
            >
              <div>
                <h2 className="font-bold text-xl text-white mb-1">
                  {job.title}
                </h2>
                <p className="text-gray-400 mb-3">{job.company} • {job.location}</p>
                <p className="text-accent font-medium mb-3">Stipend: ₹{job.stipend}</p>
                
                <p className="text-sm text-gray-300 line-clamp-3 mb-4">
                  {job.description}
                </p>
              </div>

              <div className="flex gap-3 mt-auto">
                <button
                  onClick={() => navigate(`/jobs/${job._id}`)} 
                  className="flex-1 border border-accent text-accent py-2 rounded-lg hover:bg-accent hover:text-black transition font-medium"
                >
                  Details
                </button>
                <button 
                  onClick={() => applyJob(job._id)}
                  className="flex-1 bg-accent text-black py-2 rounded-lg hover:shadow-[0_0_12px_var(--color-accent)] transition font-medium"
                >
                  Apply
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Jobs;
