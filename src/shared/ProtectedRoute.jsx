import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem("authToken");
  const userRole = localStorage.getItem("role");

  if (!token) return <Navigate to="/login" />;

  if (role && userRole !== role) {
    // Redirect to correct dashboard
    if (userRole === "PATIENT") return <Navigate to="/patient/dashboard" />;
    if (userRole === "DOCTOR") return <Navigate to="/doctor/dashboard" />;
  }

  return children;
}
