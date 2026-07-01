import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Applicants() {
  const { jobId } = useParams();
  const [apps, setApps] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get(`/applications/job/${jobId}`)
      .then(res => setApps(res.data))
      .catch(() => alert("Failed to load"));
  }, [jobId]);

  const token = localStorage.getItem("token");
  const user = token ? JSON.parse(atob(token.split(".")[1])) : null;

  return (
    <div className="min-h-screen bg-background text-white">
      {user && <Navbar role={user.role} />}
      
      <div className="p-6 max-w-4xl mx-auto mt-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-accent">
            Applicants
          </h1>
          <button
            onClick={() => navigate("/dashboard")}
            className="border border-gray-500 text-gray-300 px-4 py-2 rounded-lg hover:bg-gray-700 transition"
          >
            Back to Dashboard
          </button>
        </div>

        {apps.length === 0 && (
          <div className="bg-surface p-8 rounded-xl border border-accent/20 text-center">
            <p className="text-gray-400 text-lg">No applications yet.</p>
          </div>
        )}

        <div className="grid gap-4">
          {apps.map(a => (
            <div
              key={a._id}
              className="bg-surface p-6 rounded-xl border border-accent/20 shadow-lg flex justify-between items-center hover:border-accent/50 transition"
            >
              <div>
                <p className="text-lg font-semibold text-white mb-1">{a.student?.name}</p>
                <p className="text-gray-400">{a.student?.email}</p>
              </div>

              <a
                href={`http://localhost:5000/${a.resumeURL}`}
                target="_blank"
                rel="noreferrer"
                className="bg-accent text-black px-5 py-2 rounded-lg font-medium hover:shadow-[0_0_12px_var(--color-accent)] transition flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                </svg>
                View Resume
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Applicants;
