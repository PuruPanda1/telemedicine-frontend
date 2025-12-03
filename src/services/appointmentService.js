// src/services/appointmentsService.js
import axios from "axios";

const BASE_URL = "http://api-gateway-env.eba-xjwhnq7w.us-east-1.elasticbeanstalk.com/api/consultations";

export const getAppointments = async (doctorId, token) => {
  const response = await axios.get(`${BASE_URL}/doctor/appointments`, {
    params: { doctorId },
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const updateAppointmentStatus = async (appointmentId, status, token) => {
  const response = await axios.put(
    `${BASE_URL}/status/${appointmentId}`,
    { status },
    {
      headers: { Authorization: `Bearer ${token}` }
    }
  );
  return response.data;
};
