import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Dashboard() {

  const token = localStorage.getItem("token");
  const user = JSON.parse(atob(token.split(".")[1]));

  const navigate = useNavigate();

  const [myJobs, setMyJobs] = useState([]);
  const [jobs, setJobs] = useState([]);

  const fetchJobs = async () => {
    try {
      const res = await API.get("/jobs/pending");
      setJobs(res.data);
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  const fetchMyJobs = async () => {
    try {
      const res = await API.get("/jobs/my");
      setMyJobs(res.data);
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  const approve = async id => {
    try {
      await API.put(`/jobs/approve/${id}`);
      fetchJobs();
    } catch (err) {
      alert("Approval failed");
    }
  };

  useEffect(() => {
    if (user.role === "admin") {
      fetchJobs();
    }
    if (user.role === "recruiter") {
      fetchMyJobs();
    }
  }, []);

  return (
    <div className="min-h-screen bg-background text-white">

      {/* Navbar */}
      <Navbar role={user.role} />

      {/* Main Content */}
      <div className="p-6 max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold mb-6 text-accent">
          Welcome, {user.role}
        </h1>

        {/* ADMIN VIEW */}
        {user.role === "admin" && (
          <>
            <h2 className="text-xl font-semibold mb-4 text-accent">
              Pending Jobs
            </h2>

            {jobs.length === 0 && (
              <p className="text-gray-400">
                No pending jobs.
              </p>
            )}

            <div className="space-y-4">
              {jobs.map(job => (
                <div
                  key={job._id}
                  className="bg-surface p-5 rounded-xl
                         border border-accent/20
                         shadow-lg flex justify-between items-center
                         hover:border-accent/60
                         transition"
                >
                  <div>
                    <p className="font-semibold text-lg">{job.title}</p>
                    <p className="text-sm text-gray-400">{job.company}</p>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => approve(job._id)}
                      className="bg-accent text-black
                             px-4 py-1.5 rounded-lg
                             font-medium
                             hover:shadow-[0_0_12px_var(--color-accent)]
                             transition"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => navigate(`/applicants/${job._id}`)}
                      className="border border-accent
                             text-accent
                             px-4 py-1.5 rounded-lg
                             hover:bg-accent
                             hover:text-black
                             transition"
                    >
                      Applicants
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* STUDENT VIEW */}
        {user.role === "student" && (
          <div className="bg-surface p-6 rounded-xl border border-accent/20">
            <p className="text-gray-300 text-lg">
              Browse jobs and apply from the Jobs section.
            </p>
          </div>
        )}

        {/* RECRUITER VIEW */}
        {user.role === "recruiter" && (
          <>
            <h2 className="text-xl font-semibold mb-4 text-accent">
              My Jobs
            </h2>

            {myJobs.length === 0 && (
              <p className="text-gray-400">
                You haven’t posted any jobs yet.
              </p>
            )}

            <div className="space-y-4">
              {myJobs.map(job => (
                <div
                  key={job._id}
                  className="bg-surface p-5 rounded-xl
                         border border-accent/20
                         shadow-lg flex justify-between items-center
                         hover:border-accent/60
                         transition"
                >
                  <div>
                    <p className="font-semibold text-lg">{job.title}</p>
                    <p className="text-sm text-gray-400">{job.company}</p>
                  </div>
                  <button
                    onClick={() => navigate(`/applicants/${job._id}`)}
                    className="border border-accent
                           text-accent
                           px-4 py-1.5 rounded-lg
                           hover:bg-accent
                           hover:text-black
                           transition"
                  >
                    Applicants
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default Dashboard;
