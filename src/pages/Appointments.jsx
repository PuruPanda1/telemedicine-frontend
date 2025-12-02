
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AppointmentStatus() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const fetchAppointmentList = async () => {
      try {
        const token = localStorage.getItem("authToken");
        const patientId = localStorage.getItem("patientId");

        // Fetch appointments
        const response = await axios.get("http://localhost:8081/api/consultations", {
          params: { patientId: Number(patientId) },
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        });

        setAppointments(response.data);

      } catch (error) {
        console.error("Error fetching appointments:", error);
        navigate("/patient/login");
      }
    };

    fetchAppointmentList();
  }, [navigate]);

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center 
                    bg-gradient-to-br from-[#06213D] via-[#0B2E52] to-[#083657] relative overflow-hidden">

      {/* background glow */}
      <div className="absolute inset-0">
        <div className="w-[600px] h-[600px] bg-blue-400/20 blur-3xl rounded-full absolute left-1/3 top-1/6"></div>
        <div className="w-[500px] h-[500px] bg-cyan-300/10 blur-3xl rounded-full absolute right-1/4 bottom-1/5"></div>
      </div>

      <div className="relative w-full max-w-3xl bg-white/10 border border-white/20 p-10 rounded-2xl 
                      shadow-2xl backdrop-blur-xl">

        <h1 className="text-3xl font-bold text-white text-center mb-8 tracking-wide">
          My Appointments
        </h1>

        {appointments.length === 0 && (
          <p className="text-gray-200 text-center">No appointments booked yet.</p>
        )}

        <div className="space-y-5">
          {appointments.map((apt, index) => (
            <div key={index} className="p-5 rounded-xl bg-white/80 shadow-md text-black border border-gray-200">
              <p><b>Doctor:</b> {`${apt.doctorFirstName} ${apt.doctorLastName} (${apt.doctorSpecialisation === "None" ? "General" : apt.doctorSpecialisation})` || `Doctor #${apt.doctorId}`}</p>
              <p><b>Date:</b> {apt.appointmentDate}</p>
              <p><b>Time:</b> {apt.appointmentSlot}</p>
              <p><b>Reason:</b> {apt.reason}</p>
              <p className="mt-2">
                <b>Status:</b>

                <span
                  className={`font-semibold ${apt.status.toLowerCase() === "accepted"
                      ? "text-green-600"
                      : apt.status.toLowerCase() === "pending"
                        ? "text-yellow-600"
                        : apt.status.toLowerCase() === "rejected"
                          ? "text-red-600"
                          : "text-blue-700"
                    }`}
                >
                  {apt.status}
                </span>

              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
