import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

function Applicants() {

  const { jobId } = useParams();
  const [apps, setApps] = useState([]);

  useEffect(() => {

    API.get(`/applications/job/${jobId}`)
      .then(res => setApps(res.data))
      .catch(() => alert("Failed to load"));

  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-2xl font-bold mb-4">
        Applicants
      </h1>

      {apps.length === 0 && (
        <p>No applications yet.</p>
      )}

      {apps.map(a => (

        <div
          key={a._id}
          className="bg-white p-4 mb-3 rounded shadow"
        >

          <p><b>Name:</b> {a.student?.name}</p>
          <p><b>Email:</b> {a.student?.email}</p>

          <a
            href={`http://localhost:5000/${a.resumeURL}`}
            target="_blank"
            className="text-blue-600 underline"
          >
            View Resume
          </a>

        </div>

      ))}

    </div>
  );
}

export default Applicants;
