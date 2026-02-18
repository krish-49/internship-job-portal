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

            console.log("Success:", res.data);

            alert("✅ Job submitted for approval");

            setJob({
                title: "",
                company: "",
                description: "",
                location: "",
                stipend: ""
            });

        } catch (err) {
            console.error("Error:", err.response?.data || err.message);

            alert(
                "❌ " +
                (err.response?.data?.message || "You are not allowed to post jobs")
            );
        }
    };


  return (


    <div className="min-h-screen flex items-center justify-center bg-[#212121] px-4">

      <form
        onSubmit={submit}
        className="bg-[#323232] p-8 shadow-2xl rounded-2xl space-y-5
               w-full max-w-lg"
      >

        <h2 className="text-3xl font-bold text-center text-[#14FFEC]">
          Post Job
        </h2>

        {/* Title */}
        <input
          name="title"
          placeholder="Title"
          onChange={handleChange}
          className="w-full bg-transparent text-white
                 border-2 border-[#14FFEC]/40 rounded-lg
                 px-4 py-2
                 focus:outline-none focus:ring-2
                 focus:ring-[#14FFEC]
                 focus:border-[#14FFEC]
                 transition"
        />

        {/* Company */}
        <input
          name="company"
          placeholder="Company"
          onChange={handleChange}
          className="w-full bg-transparent text-white
                 border-2 border-[#14FFEC]/40 rounded-lg
                 px-4 py-2
                 focus:outline-none focus:ring-2
                 focus:ring-[#14FFEC]
                 focus:border-[#14FFEC]
                 transition"
        />

        {/* Description */}
        <textarea
          name="description"
          placeholder="Description"
          rows="4"
          onChange={handleChange}
          className="w-full bg-transparent text-white
                 border-2 border-[#14FFEC]/40 rounded-lg
                 px-4 py-2 resize-none
                 focus:outline-none focus:ring-2
                 focus:ring-[#14FFEC]
                 focus:border-[#14FFEC]
                 transition"
        />

        {/* Location */}
        <input
          name="location"
          placeholder="Location"
          onChange={handleChange}
          className="w-full bg-transparent text-white
                 border-2 border-[#14FFEC]/40 rounded-lg
                 px-4 py-2
                 focus:outline-none focus:ring-2
                 focus:ring-[#14FFEC]
                 focus:border-[#14FFEC]
                 transition"
        />

        {/* Stipend */}
        <input
          name="stipend"
          placeholder="Stipend"
          onChange={handleChange}
          className="w-full bg-transparent text-white
                 border-2 border-[#14FFEC]/40 rounded-lg
                 px-4 py-2
                 focus:outline-none focus:ring-2
                 focus:ring-[#14FFEC]
                 focus:border-[#14FFEC]
                 transition"
        />

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-[#ff0000] text-gray-200
                 py-2 rounded-lg font-semibold
                 hover:shadow-[0_0_10px_#0D7377]
                 hover:scale-[1.02]
                 transition-all duration-200"
        >
          Submit
        </button>

      </form>

    </div>



  );
}

export default PostJob;
