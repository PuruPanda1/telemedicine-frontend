
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function PatientAppointment() {
  const navigate = useNavigate();
  const [doctorList, setDoctorList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoctorList = async () => {
      try {
        const token = localStorage.getItem("authToken");
        const response = await axios.get("http://api-gateway-env.eba-xjwhnq7w.us-east-1.elasticbeanstalk.com/api/doctors", {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        });
        setDoctorList(response.data);
      } catch (error) {
        console.error("Error fetching doctors:", error);
        navigate("/patient/login");
      } finally {
        setLoading(false);
      }
    };
    fetchDoctorList();
  }, [navigate]);

  const [form, setForm] = useState({
    doctorId: "",
    appointmentDate: "",
    appointmentSlot: "",
    reason: "",
    status: "Pending", // Default status
    priority: "", // NEW FIELD
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("authToken");
      const patientId = localStorage.getItem("patientId"); // Assuming patientId is stored in localStorage

      const requestBody = {
        doctorId: Number(form.doctorId),
        patientId: Number(patientId),
        appointmentDate: form.appointmentDate, // LocalDate format (YYYY-MM-DD)
        appointmentSlot: form.appointmentSlot, // LocalTime format (HH:mm)
        reason: form.reason,
        status: form.status,
        priority: form.priority, // LOW, MEDIUM, HIGH
      };

      const response = await axios.post(
        "http://api-gateway-env.eba-xjwhnq7w.us-east-1.elasticbeanstalk.com/api/consultations",
        requestBody,
        {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        }
      );

      alert("Appointment Request Sent Successfully! 📩");
      console.log("API Response:", response.data);
      navigate("/patient/appointments");
    } catch (error) {
      console.error("Error booking appointment:", error);
      alert("Failed to book appointment. Please try again.");
    }
  };

  return (
    <div className="h-screen w-full flex items-center justify-center
                    bg-gradient-to-br from-[#06213D] via-[#0B2E52] to-[#083657] relative overflow-hidden">

      {/* Background blur bubbles */}
      <div className="absolute inset-0">
        <div className="w-[600px] h-[600px] bg-blue-400/20 blur-3xl rounded-full absolute left-1/3 top-1/5"></div>
        <div className="w-[500px] h-[500px] bg-cyan-300/10 blur-3xl rounded-full absolute right-1/4 bottom-1/4"></div>
      </div>

      <div className="relative max-w-xl w-full bg-white/10 backdrop-blur-2xl border border-white/20
                      shadow-2xl rounded-2xl p-10 text-white">

        <h1 className="text-3xl font-bold mb-8 text-center tracking-wide">Book Appointment</h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Doctor */}
          <div>
            <label className="font-medium">Select Doctor</label>
            <select
              name="doctorId"
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-white/90 text-black focus:outline-blue-500"
              required
            >
              <option value="">Select Doctor</option>
              {loading ? (
                <option>Loading...</option>
              ) : (
                doctorList.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    Dr. {doc.firstName} {doc.lastName} ({doc.specialization})
                  </option>
                ))
              )}
            </select>
          </div>

          {/* Priority */}
          <div>
            <label className="font-medium">Priority Level</label>
            <select
              name="priority"
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-white/90 text-black focus:outline-blue-500"
              required
            >
              <option value="">Select Priority</option>
              <option value="HIGH">HIGH</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="LOW">LOW</option>
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="font-medium">Date</label>
            <input
              type="date"
              name="appointmentDate"
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-white/90 text-black focus:outline-blue-500"
              required
            />
          </div>

          {/* Time */}
          <div>
            <label className="font-medium">Time Slot</label>
            <input
              type="time"
              name="appointmentSlot"
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-white/90 text-black focus:outline-blue-500"
              required
            />
          </div>

          {/* Reason */}
          <div>
            <label className="font-medium">Reason</label>
            <textarea
              name="reason"
              placeholder="Describe your symptoms..."
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-white/90 text-black focus:outline-blue-500"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-3 text-black font-semibold rounded-lg bg-white hover:bg-gray-200"
          >
            Submit Appointment Request
          </button>
        </form>
      </div>
    </div>
  );
}
