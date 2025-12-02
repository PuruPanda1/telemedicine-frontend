import axios from "axios";

const BASE_URL = "http://localhost:8081/api/doctors";

export const getDoctorProfile = async () => {
  // const token = localStorage.getItem("authToken");

  const token = localStorage.getItem("authToken");
  const doctorId = localStorage.getItem("doctorId");

  const res = await axios.get(`${BASE_URL}/profile`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const profile = res.data;

  // Store doctorId if available
  if (profile?.doctorId) {
    localStorage.setItem("doctorId", profile.doctorId);
  }

  return profile;
};

export const updateDoctorProfile = async (updates) => {
  // const token = localStorage.getItem("authToken");
  const token = localStorage.getItem("authToken");
  const doctorId = localStorage.getItem("doctorId");

  const res = await axios.patch(`${BASE_URL}/profile`, updates, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  return res.data;
};
