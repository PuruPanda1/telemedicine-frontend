import axios from "axios";

const BASE_URL = "http://localhost:8086/api/records";

export const createPrescriptionRecord = async (payload) => {
  const response = await axios.post(BASE_URL, payload, {
    headers: { "Content-Type": "application/json" }
  });
  return response.data;
};
