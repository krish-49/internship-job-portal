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
    <div className="min-h-screen flex items-center justify-center bg-[#212121] px-4">

      <div
        className="bg-[#2f2f2f] p-8 rounded-2xl shadow-2xl
               w-full max-w-md
               border border-[#14FFEC]/30"
      >

        <h2 className="text-3xl font-bold text-center mb-6 text-[#14FFEC]">
          Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            onChange={e => setEmail(e.target.value)}
            className="w-full bg-transparent text-white
                   border-2 border-[#14FFEC]/40
                   rounded-lg px-4 py-2
                   focus:outline-none focus:ring-2
                   focus:ring-[#14FFEC]
                   focus:border-[#14FFEC]
                   transition"
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            onChange={e => setPassword(e.target.value)}
            className="w-full bg-transparent text-white
                   border-2 border-[#14FFEC]/40
                   rounded-lg px-4 py-2
                   focus:outline-none focus:ring-2
                   focus:ring-[#14FFEC]
                   focus:border-[#14FFEC]
                   transition"
          />

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-[#14FFEC] text-black
                   py-2 rounded-lg font-semibold
                   hover:shadow-[0_0_15px_#14FFEC]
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
            className="text-[#14FFEC] hover:underline"
          >
            Register
          </Link>

        </p>

      </div>

    </div>

    );

}

export default Login;
