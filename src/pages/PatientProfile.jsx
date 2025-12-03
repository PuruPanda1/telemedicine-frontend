
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function PatientProfile() {
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState({
    id: 0,
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    dateOfBirth: "",
    gender: "",
    address: "",
    bloodGroup: "",
    emergencyContactName: "",
    emergencyContactPhone: "",
    status: "",
  });

  // Fetch profile on mount
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("authToken");
        const response = await axios.get("http://api-gateway-env.eba-xjwhnq7w.us-east-1.elasticbeanstalk.com/api/patients/profile", {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        });
        setProfileData(response.data);
        localStorage.setItem("patientId", response.data.id);
      } catch (error) {
        console.error("Error fetching profile:", error);
        navigate("/patient/login");
      }
    };
    fetchProfile();
  }, [navigate]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({ ...prev, [name]: value }));
  };

  // Save changes (POST)
  const handleSave = async () => {
    try {
      const token = localStorage.getItem("authToken");
      await axios.patch("http://api-gateway-env.eba-xjwhnq7w.us-east-1.elasticbeanstalk.com/api/patients/profile", profileData, {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      });
      alert("Profile updated successfully!");
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Failed to update profile.");
    }
  };

  const fullName = useMemo(() => {
    return `${profileData.firstName || ""} ${profileData.lastName || ""}`.trim();
  }, [profileData]);

  return (



<div className="min-h-screen w-full bg-gradient-to-br from-[#06213D] via-[#0B2E52] to-[#083657] overflow-y-auto">
  <div className="max-w-6xl mx-auto bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl px-10 py-12 text-white mt-60">
    <h1 className="text-4xl font-bold mb-10 text-center">Patient Profile</h1>



        {/* Form Sections */}
        <div className="space-y-10">
          {/* Personal Info Section */}
          <h2 className="text-2xl font-semibold mb-4">Personal Information</h2>
          <div className="grid grid-cols-2 gap-8">
            {/* First Name */}
            <div>
              <label className="block font-medium mb-1">First Name</label>
              <input
                type="text"
                name="firstName"
                value={profileData.firstName}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-white/90 text-black"
              />
            </div>
            {/* Last Name */}
            <div>
              <label className="block font-medium mb-1">Last Name</label>
              <input
                type="text"
                name="lastName"
                value={profileData.lastName}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-white/90 text-black"
              />
            </div>
            {/* Date of Birth */}
            <div>
              <label className="block font-medium mb-1">Date of Birth</label>
              <input
                type="date"
                name="dateOfBirth"
                value={profileData.dateOfBirth || ""}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-white/90 text-black"
              />
            </div>
            {/* Gender */}
            <div>
              <label className="block font-medium mb-1">Gender</label>
              <select
                name="gender"
                value={profileData.gender}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-white/90 text-black"
              >
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
                <option value="OTHER">Other</option>
                <option value="UNKNOWN">Prefer not to say</option>
              </select>
            </div>
          </div>

          {/* Contact Info Section */}
          <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <label className="block font-medium mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={profileData.email}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-white/90 text-black"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Phone Number</label>
              <input
                type="text"
                name="phoneNumber"
                value={profileData.phoneNumber || ""}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-white/90 text-black"
              />
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="block font-medium mb-1">Address</label>
            <input
              type="text"
              name="address"
              value={profileData.address || ""}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-white/90 text-black"
            />
          </div>

          {/* Blood Group */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <label className="block font-medium mb-1">Blood Group</label>
              <input
                type="text"
                name="bloodGroup"
                value={profileData.bloodGroup || ""}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-white/90 text-black"
              />
            </div>
          </div>

          {/* Emergency Contact */}
          <h2 className="text-2xl font-semibold mb-4">Emergency Contact</h2>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <label className="block font-medium mb-1">Contact Name</label>
              <input
                type="text"
                name="emergencyContactName"
                value={profileData.emergencyContactName || ""}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-white/90 text-black"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Contact Phone</label>
              <input
                type="text"
                name="emergencyContactPhone"
                value={profileData.emergencyContactPhone || ""}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-white/90 text-black"
              />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="w-full mt-10 bg-white hover:bg-gray-200 text-black font-semibold py-4 rounded-lg transition"
        >
          Save Changes
        </button>
      </div>
    </div>

  );
}
