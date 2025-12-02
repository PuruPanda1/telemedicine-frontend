import React from "react";
import { NavLink } from "react-router-dom";
import { FiActivity, FiCalendar, FiFileText, FiSettings } from "react-icons/fi";
// Avatar/profile shown in Topbar, so omit from sidebar to avoid duplication

const navItems = [
  { label: "Dashboard", icon: FiActivity, to: "/doctor/dashboard" },
  { label: "Appointments", icon: FiCalendar, to: "/doctor/appointments" },
  { label: "Medical Records", icon: FiFileText, to: "/doctor/records" },
  { label: "Settings", icon: FiSettings, to: "/doctor/settings" },
];

const Sidebar = () => {
  return (
    <aside className="hidden md:flex flex-col w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 sticky top-0 h-screen">
      <div className="flex items-center gap-2 px-6 pt-5 pb-4 border-b border-slate-100 dark:border-slate-700">
        <div className="h-9 w-9 rounded-2xl bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
          E
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">E-Telemedicine</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Doctor Portal</p>
        </div>
      </div>

      <div className="px-4 py-4">
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                    isActive
                          ? "bg-blue-50 text-blue-600"
                            : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-slate-100"
                  }`
                }
              >
                <Icon className="text-lg" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto px-4 pb-4">
        <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 text-white text-xs">
          <p className="font-semibold mb-1">Remote Monitoring</p>
          <p className="opacity-80">
            Stay ahead of critical cases with real-time alerts and insights.
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
