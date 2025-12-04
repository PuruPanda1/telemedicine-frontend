import { Outlet } from "react-router-dom";
import PatientSidebar from "./PatientSidebar";

export default function PatientLayout() {
  return (
    <div className="flex h-screen w-screen overflow-hidden">

      {/* SIDEBAR */}
      <div className="min-w-64 h-full">
        <PatientSidebar />
      </div>

      {/* MAIN PAGE */}
      <div
        className="
          flex-1 overflow-auto
          bg-gradient-to-br from-[#0A1A2F] via-[#0F2A45] to-[#113A57]
          p-10
        "
      >
        <Outlet />   {/* ← THIS RENDERS THE PATIENT PAGES */}
      </div>

    </div>
  );
}
