import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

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

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-2xl font-bold mb-4">
        Available Jobs
      </h1>

      <div className="grid gap-4">

        {jobs.map(job => (
          <div
            key={job._id}
            className="bg-white p-4 rounded shadow"
          >

            <h2 className="font-bold text-lg">
              {job.title}
            </h2>

            <p>Company - {job.company}</p>
            <p>Location - {job.location}</p>
            <p>Stipend - ₹{job.stipend}</p>

            <p className="text-sm text-gray-600 mt-2">
              {job.description}
            </p>

            <div className="flex gap-2">
              <button
              onClick={() => navigate(`/jobs/${job._id}`)} 
              className="mx-1 mt-2 p-1.5 border-2 rounded-2xl w-50"
              >Veiw Details</button>


              <button 
              onClick={() => applyJob(job._id)}
              className="mx-1 mt-2 p-1.5 border-2 rounded-2xl w-50"
              >Apply</button>
            </div>
            

          </div>
        ))}

      </div>

    </div>
  );
}

export default Jobs;
