const STORAGE_KEY = "doctor.profile.v1";

const defaultDoctor = {
  firstName: "Rohith",
  lastName: "Kumar",
  email: "rohith@example.com",
  phoneNumber: "+1-555-0123",
  dateOfBirth: "1980-06-15",
  gender: "Male",
  address: "123 Clinic Street, Springfield",
  specialisation: "General Medicine",
};

export const getDoctor = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultDoctor };
    return JSON.parse(raw);
  } catch (err) {
    console.error("Failed to read doctor profile", err);
    return { ...defaultDoctor };
  }
};

export const updateDoctor = (updates) => {
  try {
    const current = getDoctor();
    const merged = { ...current, ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    // Dispatch a custom event so UI can react to profile updates
    try {
      window.dispatchEvent(new CustomEvent("doctor-profile-updated", { detail: merged }));
    } catch (e) {
      // ignore in non-browser environments
    }
    return merged;
  } catch (err) {
    console.error("Failed to save doctor profile", err);
    throw err;
  }
};

export default { getDoctor, updateDoctor };
