import { useState } from "react";
import API from "../services/api";

function PostJob() {
  const [job, setJob] = useState({
    title: "",
    company: "",
    description: "",
    location: "",
    stipend: ""
  });

  const handleChange = e => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const submit = async e => {
    e.preventDefault();
    try {
      const res = await API.post("/jobs", job);
      alert("✅ Job submitted for approval");
      setJob({
        title: "", company: "", description: "", location: "", stipend: ""
      });
    } catch (err) {
      alert("❌ " + (err.response?.data?.message || "You are not allowed to post jobs"));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 text-white">
      <form
        onSubmit={submit}
        className="bg-surface p-8 shadow-2xl rounded-2xl space-y-5 w-full max-w-lg border border-accent/30"
      >
        <h2 className="text-3xl font-bold text-center text-accent">
          Post Job
        </h2>

        <input
          name="title"
          placeholder="Title"
          value={job.title}
          onChange={handleChange}
          className="w-full bg-transparent text-white border-2 border-accent/40 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition"
        />

        <input
          name="company"
          placeholder="Company"
          value={job.company}
          onChange={handleChange}
          className="w-full bg-transparent text-white border-2 border-accent/40 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition"
        />

        <textarea
          name="description"
          placeholder="Description"
          rows="4"
          value={job.description}
          onChange={handleChange}
          className="w-full bg-transparent text-white border-2 border-accent/40 rounded-lg px-4 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition"
        />

        <input
          name="location"
          placeholder="Location"
          value={job.location}
          onChange={handleChange}
          className="w-full bg-transparent text-white border-2 border-accent/40 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition"
        />

        <input
          name="stipend"
          placeholder="Stipend"
          value={job.stipend}
          onChange={handleChange}
          className="w-full bg-transparent text-white border-2 border-accent/40 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition"
        />

        <button
          type="submit"
          className="w-full bg-accent text-black py-2 rounded-lg font-semibold hover:shadow-[0_0_10px_var(--color-accent)] hover:scale-[1.02] transition-all duration-200"
        >
          Submit
        </button>

      </form>
    </div>
  );
}

export default PostJob;
