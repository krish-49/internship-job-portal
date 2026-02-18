import { Link, useNavigate } from "react-router-dom";

function Navbar({ role }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="bg-[#1a1a1a] text-white px-6 py-4
                flex justify-between items-center
                border-b border-[#14FFEC]/30">

      {/* Logo */}
      <h1 className="font-bold text-xl text-[#14FFEC] tracking-wide">
        Internship Portal
      </h1>

      {/* Links */}
      <div className="flex items-center gap-6 text-sm font-medium">

        <Link
          to="/dashboard"
          className="hover:text-[#14FFEC] transition"
        >
          Dashboard
        </Link>

        {role === "student" && (
          <Link
            to="/jobs"
            className="hover:text-[#14FFEC] transition"
          >
            Jobs
          </Link>
        )}

        {role === "recruiter" && (
          <Link
            to="/post-job"
            className="hover:text-[#14FFEC] transition"
          >
            Post Job
          </Link>
        )}

        {role === "admin" && (
          <Link
            to="/dashboard"
            className="hover:text-[#14FFEC] transition"
          >
            Approvals
          </Link>
        )}

        {/* Logout */}
        <button
          onClick={logout}
          className="border border-red-500 text-red-500
                 px-4 py-1.5 rounded-lg
                 hover:bg-red-500 hover:text-white
                 transition"
        >
          Logout
        </button>

      </div>

    </div>

  );
}

export default Navbar;
