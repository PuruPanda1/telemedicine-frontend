import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/doctor/layout/Sidebar";
import Topbar from "../components/doctor/layout/Topbar";

const DoctorLayout = () => {
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Topbar pathname={location.pathname} />
        <main className="flex-1 px-6 pb-6 pt-4 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DoctorLayout;
