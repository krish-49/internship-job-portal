import { Link, useNavigate } from "react-router-dom";

function Navbar({ role }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="bg-background text-white px-6 py-4
                flex justify-between items-center
                border-b border-accent/30 shadow-md">

      {/* Logo */}
      <h1 className="font-bold text-xl text-accent tracking-wide cursor-pointer" onClick={() => navigate("/dashboard")}>
        Internship Portal
      </h1>

      {/* Links */}
      <div className="flex items-center gap-6 text-sm font-medium">

        <Link
          to="/dashboard"
          className="hover:text-accent transition"
        >
          Dashboard
        </Link>

        {role === "student" && (
          <Link
            to="/jobs"
            className="hover:text-accent transition"
          >
            Jobs
          </Link>
        )}

        {role === "recruiter" && (
          <Link
            to="/post-job"
            className="hover:text-accent transition"
          >
            Post Job
          </Link>
        )}

        {role === "admin" && (
          <Link
            to="/dashboard"
            className="hover:text-accent transition"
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
