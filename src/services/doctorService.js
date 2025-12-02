import axios from "axios";

const BASE_URL = "http://localhost:8081/api/doctors";

export const getDoctorProfile = async () => {
  // const token = localStorage.getItem("authToken");

  const token = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJwdXJhYm1vZGkxOTk1QGdtYWlsLmNvbSIsInJvbGUiOiJET0NUT1IiLCJpYXQiOjE3NjQ2OTg2OTAsImV4cCI6MTc2NDcwMDQ5MH0.GdrQ_4qzppbKY9xAO0pkUUsO2uzTdDwuHTAxIP7YpIU";
  const res = await axios.get(`${BASE_URL}/profile`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};

export const updateDoctorProfile = async (updates) => {
  // const token = localStorage.getItem("authToken");

  const token = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJwdXJhYm1vZGkxOTk1QGdtYWlsLmNvbSIsInJvbGUiOiJET0NUT1IiLCJpYXQiOjE3NjQ2OTg2OTAsImV4cCI6MTc2NDcwMDQ5MH0.GdrQ_4qzppbKY9xAO0pkUUsO2uzTdDwuHTAxIP7YpIU";
  const res = await axios.patch(`${BASE_URL}/profile`, updates, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  return res.data;
};
