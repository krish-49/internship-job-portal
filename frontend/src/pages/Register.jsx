import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student"
  });

  const navigate = useNavigate();

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/register", {
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role
      });

      alert("Registered Successfully!");
      navigate("/");
    } catch (err) {
      alert("Error: " + (err.response?.data?.message || "Failed"));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 text-white">

      <div className="bg-surface p-8 rounded-2xl shadow-2xl w-full max-w-md border border-accent/30">

        <h2 className="text-3xl font-bold text-center mb-6 text-accent">
          Create Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            required
            className="w-full bg-transparent text-white border-2 border-accent/40 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition"
          />

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            onChange={handleChange}
            required
            className="w-full bg-transparent text-white border-2 border-accent/40 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition"
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            required
            className="w-full bg-transparent text-white border-2 border-accent/40 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition"
          />

          <select
            name="role"
            onChange={handleChange}
            className="w-full bg-surface text-white border-2 border-accent/40 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition"
          >
            <option value="student">Student</option>
            <option value="recruiter">Recruiter</option>
          </select>

          <button
            type="submit"
            className="w-full bg-accent text-black py-2 rounded-lg font-semibold hover:shadow-[0_0_15px_var(--color-accent)] hover:scale-[1.02] transition-all duration-200"
          >
            Register
          </button>

        </form>

        <p className="text-center text-sm text-gray-400 mt-5">
          Already have an account?{" "}
          <Link to="/" className="text-accent hover:underline">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;
