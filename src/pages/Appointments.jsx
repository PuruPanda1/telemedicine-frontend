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

        const response = await axios.get("http://api-gateway-env.eba-xjwhnq7w.us-east-1.elasticbeanstalk.com/api/consultations", {
          params: { patientId: Number(patientId) },
          headers: { Authorization: `Bearer ${token}` },
        });

        setAppointments(response.data);

      } catch (error) {
        console.error("Error fetching appointments:", error);
        navigate("/login");
      }
    };

    fetchAppointmentList();
  }, [navigate]);

  return (
    <div className="w-full h-full overflow-y-auto px-6 py-10">

      <h1 className="text-3xl font-bold text-white mb-8 tracking-wide">
        My Appointments
      </h1>

      {appointments.length === 0 && (
        <p className="text-gray-200 text-center text-lg mt-10">
          No appointments booked yet.
        </p>
      )}

      <div className="flex flex-col gap-6">

        {appointments.map((apt, index) => (
          <div
            key={index}
            className="
              bg-white/20 backdrop-blur-xl
              border border-white/30
              shadow-xl rounded-2xl p-6
              text-white
            "
          >
            <div className="space-y-1 text-[15px]">

              <p>
                <span className="font-semibold">Doctor:</span>{" "}
                {apt.doctorFirstName && apt.doctorLastName
                  ? `${apt.doctorFirstName} ${apt.doctorLastName} (${apt.doctorSpecialisation === "None"
                      ? "General"
                      : apt.doctorSpecialisation})`
                  : `Doctor #${apt.doctorId}`}
              </p>

              <p>
                <span className="font-semibold">Date:</span>{" "}
                {apt.appointmentDate}
              </p>

              <p>
                <span className="font-semibold">Time:</span>{" "}
                {apt.appointmentSlot}
              </p>

              <p>
                <span className="font-semibold">Reason:</span>{" "}
                {apt.reason}
              </p>

              <p className="mt-3">
                <span className="font-semibold">Status:</span>{" "}
                <span
                  className={`
                    font-bold
                    ${apt.status.toLowerCase() === "accepted"
                      ? "text-green-300"
                      : apt.status.toLowerCase() === "pending"
                      ? "text-yellow-300"
                      : apt.status.toLowerCase() === "rejected"
                      ? "text-red-400"
                      : "text-blue-300"
                    }
                  `}
                >
                  {apt.status}
                </span>
              </p>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}
