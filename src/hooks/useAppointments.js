// src/hooks/useAppointments.js
import { useEffect, useState } from "react";
import { getAppointments, updateAppointmentStatus } from "../services/appointmentService";

export const useAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // const token = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJwdXJhYm1vZGkxOTk1QGdtYWlsLmNvbSIsInJvbGUiOiJET0NUT1IiLCJpYXQiOjE3NjQ2OTM2NzMsImV4cCI6MTc2NDY5NTQ3M30.TkUVqRLtTW0jRCEoBKmC2Y1pMzt2XNGf_GmRZH0-Kow"
  // const doctorId = 1;

  const token = localStorage.getItem("authToken");
  const doctorId = localStorage.getItem("doctorId");

  const fetchData = async () => {
    try {
      setLoading(true);
      const data = await getAppointments(doctorId, token);
      console.log(data);
      setAppointments(data);
    } catch (err) {
      setError("Failed to load appointments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const changeStatus = async (appointmentId, status) => {
    await updateAppointmentStatus(appointmentId, status, token);
    await fetchData(); // refresh list
  };

  return { appointments, loading, error, refresh: fetchData, changeStatus };
};
