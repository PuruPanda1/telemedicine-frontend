import { useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient";

export default function PatientNotifications() {

  const notifications = [
    { id: 1, message: "Doctor reviewed your last report 📄", time: "2 hours ago" },
    { id: 2, message: "Tomorrow consultation at 5:00 PM 🕔", time: "1 day ago" },
    { id: 3, message: "Prescription updated 💊", time: "3 days ago" },
    { id: 4, message: "Abnormal BP detected ⚠ Please update reading", time: "5 days ago" },
  ];

  return (
    <div className="h-screen w-full flex items-center justify-center 
                    bg-gradient-to-br from-[#06213D] via-[#0B2E52] to-[#083657] relative overflow-hidden p-6">

      {/* Glow Background */}
      <div className="absolute inset-0">
        <div className="w-[550px] h-[550px] bg-blue-400/20 blur-[120px] absolute left-1/3 top-1/6"></div>
        <div className="w-[450px] h-[450px] bg-cyan-300/10 blur-[120px] absolute right-1/4 bottom-1/4"></div>
      </div>

      {/* Notification Panel */}
      <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 
                      shadow-2xl rounded-2xl p-10 max-w-3xl w-full text-white">

        <h1 className="text-3xl font-bold text-center mb-8 tracking-wide">🔔 Notifications</h1>

        <div className="space-y-5">
          {notifications.map((note) => (
            <div
              key={note.id}
              className="p-5 bg-white/80 border border-gray-200 rounded-xl text-black shadow-md 
                         hover:bg-white transition cursor-pointer"
            >
              <p className="font-semibold">{note.message}</p>
              <p className="text-gray-600 text-sm mt-1">{note.time}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
