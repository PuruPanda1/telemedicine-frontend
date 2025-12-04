import { useState } from "react";

export default function UploadHealthData() {
  const [data, setData] = useState({
    heartRate: "",
    bloodPressure: "",
    steps: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("Health data uploaded successfully! 🚀");

    setTimeout(() => setMessage(""), 3000);
    setData({ heartRate: "", bloodPressure: "", steps: "" });
  };

  return (
    <div className="h-screen w-full flex items-center justify-center px-6
                    bg-gradient-to-br from-[#0A1A2F] via-[#0F2A45] to-[#113A57]">

      <div className="w-full max-w-xl bg-white/10 backdrop-blur-xl shadow-2xl border border-white/20 
                      rounded-2xl p-10">

        <h1 className="text-4xl font-bold text-white text-center mb-8 tracking-wide">
          Upload Health Data 🩺
        </h1>

        {message && (
          <p className="text-center font-semibold mb-4 p-3 rounded-lg 
                         bg-green-300 text-green-900 animate-pulse">
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="text-gray-200 font-semibold">Heart Rate (bpm)</label>
            <input
              type="number"
              name="heartRate"
              value={data.heartRate}
              onChange={handleChange}
              className="w-full mt-2 p-3 bg-white rounded-lg shadow-sm outline-none
                         text-gray-700 focus:ring-2 focus:ring-blue-400"
              placeholder="e.g. 78"
            />
          </div>

          <div>
            <label className="text-gray-200 font-semibold">Blood Pressure</label>
            <input
              type="text"
              name="bloodPressure"
              value={data.bloodPressure}
              onChange={handleChange}
              className="w-full mt-2 p-3 bg-white rounded-lg shadow-sm outline-none
                         text-gray-700 focus:ring-2 focus:ring-blue-400"
              placeholder="120/80"
            />
          </div>

          <div>
            <label className="text-gray-200 font-semibold">Daily Steps</label>
            <input
              type="number"
              name="steps"
              value={data.steps}
              onChange={handleChange}
              className="w-full mt-2 p-3 bg-white rounded-lg shadow-sm outline-none
                         text-gray-700 focus:ring-2 focus:ring-blue-400"
              placeholder="5230"
            />
          </div>

          <button 
            className="w-full bg-white text-black font-semibold py-3 rounded-lg text-lg
                       hover:bg-gray-200 transition shadow-md">
            Upload
          </button>

        </form>
      </div>
    </div>
  );
}
