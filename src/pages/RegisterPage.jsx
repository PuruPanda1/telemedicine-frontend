import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("patient");

  const handleRegister = async (e) => {
    e.preventDefault();
    if (firstName && lastName && email && password) {

      try{
        const response = await axios.post("http://api-gateway-env.eba-xjwhnq7w.us-east-1.elasticbeanstalk.com/auth/register",{
          firstName,
          lastName,
          email,
          password,
          role
        });

        if(response.status === 200){
          // alert("Registration Success");
          console.log("Registration Success");
          navigate("/patient/login");
        }
      }catch(error){
        console.error("Failed ", error);
        alert("Registration Failed");
      }

    }else{
      alert("Please fill all fields");
    }
  };

  return (
    <div
      className="flex items-center justify-center h-screen"
      style={{
        backgroundImage: `url("https://static.vecteezy.com/system/resources/thumbnails/043/099/032/small_2x/online-doctor-consultation-icon-online-healthcare-and-medical-advise-medical-banner-telemedicine-ehealth-blue-medical-background-made-with-cross-shape-symbol-vector.jpg")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      <div className="bg-white/85 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-96">
        <h2 className="text-2xl font-bold text-center mb-5 text-blue-600">
          Create Account
        </h2>

        <form onSubmit={handleRegister} className="flex flex-col gap-4">

          <input type="text" placeholder="First Name" value={firstName}
            onChange={(e) => setFirstName(e.target.value)} className="border p-2 rounded-md" />

          <input type="text" placeholder="Last Name" value={lastName}
            onChange={(e) => setLastName(e.target.value)} className="border p-2 rounded-md" />

          <input type="email" placeholder="Email" value={email}
            onChange={(e) => setEmail(e.target.value)} className="border p-2 rounded-md" />

          <input type="password" placeholder="Password" value={password}
            onChange={(e) => setPassword(e.target.value)} className="border p-2 rounded-md" />

          <select value={role} onChange={(e) => setRole(e.target.value)} className="border p-2 rounded-md">
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
            <option value="admin">Admin</option>
          </select>

          <button type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md transition">
            Register
          </button>
        </form>

        <p className="text-center text-sm text-gray-700 mt-4">
          Already a user? <a href="/login" className="text-blue-600 font-semibold">Login</a>
        </p>
      </div>
    </div>
  );
}
