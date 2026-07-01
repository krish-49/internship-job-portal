import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", {
        email,
        password
      });

      localStorage.setItem("token", res.data.token);

      navigate("/dashboard");
    } catch (err) {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 text-white">

      <div
        className="bg-surface p-8 rounded-2xl shadow-2xl
               w-full max-w-md
               border border-accent/30"
      >

        <h2 className="text-3xl font-bold text-center mb-6 text-accent">
          Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            onChange={e => setEmail(e.target.value)}
            className="w-full bg-transparent text-white
                   border-2 border-accent/40
                   rounded-lg px-4 py-2
                   focus:outline-none focus:ring-2
                   focus:ring-accent
                   focus:border-accent
                   transition"
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            onChange={e => setPassword(e.target.value)}
            className="w-full bg-transparent text-white
                   border-2 border-accent/40
                   rounded-lg px-4 py-2
                   focus:outline-none focus:ring-2
                   focus:ring-accent
                   focus:border-accent
                   transition"
          />

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-accent text-black
                   py-2 rounded-lg font-semibold
                   hover:shadow-[0_0_15px_var(--color-accent)]
                   hover:scale-[1.02]
                   transition-all duration-200"
          >
            Login
          </button>

        </form>

        {/* Register */}
        <p className="text-center text-sm text-gray-400 mt-5">

          Don't have an account?{" "}

          <Link
            to="/register"
            className="text-accent hover:underline"
          >
            Register
          </Link>

        </p>

      </div>

    </div>

    );

}

export default Login;
