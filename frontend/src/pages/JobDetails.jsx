import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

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

  if (loading) {
    return <p className="p-6">Loading...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">

      <div className="bg-white shadow rounded p-6 w-full max-w-2xl">

        <h1 className="text-2xl font-bold mb-2">
          {job.title}
        </h1>

        <p className="text-gray-700 mb-1">
          <b>Company:</b> {job.company}
        </p>

        <p className="text-gray-700 mb-1">
          <b>Location:</b> {job.location}
        </p>

        <p className="text-gray-700 mb-1">
          <b>Stipend:</b> ₹{job.stipend}
        </p>

        <p className="text-gray-700 mb-3">
          <b>Posted By:</b> {job.recruiter?.name}
        </p>

        <hr className="my-4" />

        <h2 className="font-bold mb-2">
          Job Description
        </h2>

        <p className="text-gray-600 leading-relaxed">
          {job.description}
        </p>

        <div className="mt-6 flex gap-3">

          <button
            onClick={() => navigate("/jobs")}
            className="border px-4 py-2 rounded hover:bg-gray-100"
          >
            Back
          </button>

          <button
            onClick={() => navigate(`/apply/${job._id}`)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Apply
          </button>

        </div>

      </div>

    </div>
  );
}

export default JobDetails;
