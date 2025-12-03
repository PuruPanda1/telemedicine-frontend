import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    if (email && password) {

      try{
        const response = await axios.post("http://api-gateway-env.eba-xjwhnq7w.us-east-1.elasticbeanstalk.com/auth/login",{
          email,
          password,
        });

        if(response.status === 200){
          
          console.log("Login Success");
          
          const token = response.data.token;
          const role = response.data.role;

          localStorage.setItem("authToken", token);

          if(role === "patient"){
            navigate("/patient/dashboard");
          }else if(role === "doctor"){
            navigate("/doctor/dashboard");
          }else{
            navigate("/admin/dashboard");
          }
          
          
        }
      }catch(error){
        console.error("Failed ", error);
        alert("Login Failed");
      }



      // localStorage.setItem("patientToken", "LOGGED_IN");
    }
  };

  return (
    <div 
      className="flex items-center justify-center min-h-screen w-full"
      style={{
        backgroundImage: `url("https://static.vecteezy.com/system/resources/previews/006/946/668/non_2x/doctor-online-and-medical-communication-concept-woman-patient-consulting-health-with-doctor-illustration-vector.jpg")`,
        backgroundSize: "100% 100%",   // 📌 Forces full coverage
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <div className="bg-white/90 backdrop-blur-xl p-8 rounded-2xl shadow-xl w-96">

        <h2 className="text-2xl font-bold text-center mb-6 text-blue-600">
          Login
        </h2>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            className="border p-2 rounded-md w-full"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            className="border p-2 rounded-md w-full"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>

        <p className="text-sm text-center text-gray-700 mt-4">
          New user? <a href="/register" className="text-blue-600 font-semibold">Create account</a>
        </p>

      </div>
    </div>
  );
}





// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function PatientLogin() {
//   const navigate = useNavigate();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("patient"); // 🔥 Default role

//   const handleLogin = (e) => {
//     e.preventDefault();

//     if (email && password) {
//       localStorage.setItem("role", role);
//       localStorage.setItem("token", "LOGGED_IN");

//       // 🔥 Redirect based on role
//       if (role === "patient") navigate("/patient/dashboard");
//       if (role === "doctor") navigate("/doctor/dashboard");
//       if (role === "admin") navigate("/admin/panel");
//     }
//   };

//   return (
//     <div className="flex items-center justify-center h-screen bg-gray-200">
//       <div className="bg-white p-8 rounded-lg shadow-lg w-96">
        
//         <h2 className="text-2xl font-bold text-center mb-6 text-blue-600">
//           Login Portal
//         </h2>

//         <form onSubmit={handleLogin} className="flex flex-col gap-4">

//           {/* 🔹 Email */}
//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e)=>setEmail(e.target.value)}
//             className="border p-2 rounded-md w-full"
//           />

//           {/* 🔹 Password */}
//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e)=>setPassword(e.target.value)}
//             className="border p-2 rounded-md w-full"
//           />

//           {/* 🔥 Role Dropdown */}
//           <select
//             value={role}
//             onChange={(e)=>setRole(e.target.value)}
//             className="border p-2 rounded-md w-full"
//           >
//             <option value="patient">Patient</option>
//             <option value="doctor">Doctor</option>
//             <option value="admin">Admin</option>
//           </select>

//           <button
//             type="submit"
//             className="bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
//           >
//             Login
//           </button>
//         </form>

//         <p className="text-sm text-center text-gray-600 mt-4">
//           New user? <a href="/patient/register" className="text-blue-600">Create account</a>
//         </p>

//       </div>
//     </div>
//   );
// }
