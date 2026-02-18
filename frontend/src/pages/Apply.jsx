import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

function Apply() {

  const { id } = useParams(); // jobId
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const [resume, setResume] = useState(null);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async e => {
    e.preventDefault();

    if (!resume) {
      alert("Upload resume");
      return;
    }

    const data = new FormData();

    data.append("name", form.name);
    data.append("email", form.email);
    data.append("phone", form.phone);
    data.append("resume", resume);
    data.append("jobId", id);

    try {
      await API.post("/applications", data);

      alert("✅ Applied successfully");

      navigate("/jobs");

    } catch (err) {
      alert("❌ Apply failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">

      <form
        onSubmit={submit}
        className="bg-white p-6 w-96 shadow rounded space-y-3"
      >

        <h2 className="text-xl font-bold text-center">
          Apply for Job
        </h2>

        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
          className="input"
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          className="input"
          required
        />

        <input
          name="phone"
          placeholder="Phone"
          onChange={handleChange}
          className="input"
          required
        />

        <input
          type="file"
          accept="application/pdf"
          onChange={e => setResume(e.target.files[0])}
          required
        />

        <button
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          Submit Application
        </button>

      </form>

    </div>
  );
}

export default Apply;
