import { Link } from "react-router-dom";

export default function PatientSidebar() {
  return (
    <div
      className="
        h-full w-64 px-6 py-8
        bg-[#0D1117]/90 backdrop-blur-xl
        border-r border-white/10 shadow-xl
        text-white space-y-6 flex flex-col
      "
      style={{ boxShadow: "0 0 40px rgba(0,0,0,0.35)" }}
    >
      <h2 className="text-lg font-semibold tracking-wide mb-4 text-gray-200">
        Patient Portal 🏥
      </h2>

      <nav className="flex flex-col gap-3 text-[15.5px] font-medium">
        <SidebarLink to="/patient/dashboard" label="Dashboard" icon="🏠" />
        <SidebarLink to="/patient/profile" label="Profile" icon="👤" />
        <SidebarLink to="/patient/upload" label="Upload Health Data" icon="📤" />
        <SidebarLink to="/patient/appointment" label="Book Appointment" icon="📅" />
        <SidebarLink to="/patient/appointments" label="Appointments" icon="📌" />
        <SidebarLink to="/patient/medical-records" label="Medical Records" icon="📁" />
      </nav>

      {/* FIXED LOGOUT */}
      <button
        onClick={() => {
          localStorage.removeItem("authToken");
          localStorage.removeItem("role");
          window.location.href = "/login";
        }}
        className="
          text-red-400 hover:text-red-300 font-semibold mt-auto py-2
          border border-transparent hover:border-red-500
          transition-all duration-300 rounded-lg
        "
      >
        🚪 Logout
      </button>
    </div>
  );
}

function SidebarLink({ to, icon, label }) {
  return (
    <Link
      to={to}
      className="
        flex items-center gap-2 px-3 py-2 rounded-lg
        text-gray-300 hover:text-white
        hover:bg-white/15 transition-all duration-300
        tracking-wide
      "
    >
      <span className="text-lg">{icon}</span> {label}
    </Link>
  );
}
