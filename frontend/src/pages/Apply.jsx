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
    <div className="min-h-screen bg-background flex justify-center items-center px-4 text-white">

      <form
        onSubmit={submit}
        className="bg-surface p-8 shadow-2xl rounded-2xl space-y-5 w-full max-w-md border border-accent/30"
      >
        <h2 className="text-3xl font-bold text-center text-accent mb-2">
          Apply for Job
        </h2>

        <input
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
          className="w-full bg-transparent text-white border-2 border-accent/40 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition"
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email Address"
          onChange={handleChange}
          className="w-full bg-transparent text-white border-2 border-accent/40 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition"
          required
        />

        <input
          name="phone"
          placeholder="Phone Number"
          onChange={handleChange}
          className="w-full bg-transparent text-white border-2 border-accent/40 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition"
          required
        />

        <div className="border-2 border-dashed border-accent/40 rounded-lg p-4 text-center hover:bg-accent/5 transition cursor-pointer relative">
          <input
            type="file"
            accept="application/pdf"
            onChange={e => setResume(e.target.files[0])}
            required
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <p className="text-gray-300">
            {resume ? <span className="text-accent font-semibold">{resume.name}</span> : "Click to upload Resume (PDF)"}
          </p>
        </div>

        <button
          type="submit"
          className="w-full bg-accent text-black py-2.5 rounded-lg font-semibold hover:shadow-[0_0_15px_var(--color-accent)] hover:scale-[1.02] transition-all duration-200 mt-4"
        >
          Submit Application
        </button>
        
        <button
          type="button"
          onClick={() => navigate("/jobs")}
          className="w-full bg-transparent text-gray-400 py-2 rounded-lg font-semibold hover:text-white transition-all duration-200"
        >
          Cancel
        </button>

      </form>

    </div>
  );
}

export default Apply;
