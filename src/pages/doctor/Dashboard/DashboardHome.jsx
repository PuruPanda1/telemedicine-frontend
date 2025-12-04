import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiUser, FiAlertCircle, FiClock, FiBell } from "react-icons/fi";
import StatsCard from "../../../components/doctor/dashboard/StatsCard";
import OverviewCharts from "../../../components/doctor/dashboard/OverviewCharts";
import { mockStats, mockNotifications, mockAppointments } from "../../../utils/mockData";

const DashboardHome = () => {
  const navigate = useNavigate();
  const [readIds, setReadIds] = useState(() => mockNotifications.filter(n => n.read).map(n => n.id));
  const handleRecentClick = (n) => {
    if (!readIds.includes(n.id)) setReadIds(ids => [...ids, n.id]);
    if (n.appointmentId) {
      navigate(`/doctor/appointments?focus=${encodeURIComponent(n.appointmentId)}`);
      return;
    }
    if (n.type === "REMINDER") {
      navigate(`/doctor/records`);
      return;
    }
    navigate(`/doctor/records`);
  };

  const iconMap = {
    APPOINTMENT: <FiUser className="text-blue-500 text-base" />,
    ALERT: <FiAlertCircle className="text-red-500 text-base" />,
    REMINDER: <FiClock className="text-amber-500 text-base" />,
  };

  const getContext = (n) => {
    if (n.type === "APPOINTMENT" && n.appointmentId) {
      const appt = mockAppointments.find(a => a.id === n.appointmentId);
      if (appt) return `${appt.patientName} • ${appt.complaint}`;
    }
    if (n.type === "REMINDER" && n.appointmentId) {
      const appt = mockAppointments.find(a => a.id === n.appointmentId);
      if (appt) return `Reminder for ${appt.patientName}`;
    }
    if (n.type === "ALERT") {
      return "Critical alert";
    }
    return null;
  };
  return (
    <div className="space-y-6">
      {/* Top stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          label="Today's Appointments"
          value={mockStats.todayAppointments}
          subtitle="Total scheduled for today"
        />
        <StatsCard
          label="Pending Approvals"
          value={mockStats.pendingApprovals}
          subtitle="Require your decision"
        />
        <StatsCard
          label="Active Patients"
          value={mockStats.activePatients}
          subtitle="Under your care"
        />
        <StatsCard
          label="Critical Alerts"
          value={mockStats.criticalAlerts}
          subtitle="Needs immediate attention"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <OverviewCharts />
        </div>

        {/* Recent notifications */}
        <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm p-4">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">Recent Activity</p>
          <div className="space-y-3">
            {mockNotifications.slice(0, 4).map((n) => {
              return (
                <div
                  key={n.id}
                  className={`flex items-center gap-3 rounded-xl bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs text-slate-700 dark:text-slate-200 cursor-pointer hover:bg-blue-50 dark:hover:bg-slate-700 transition border-l-4 ${
                    n.type === 'APPOINTMENT' ? 'border-blue-500' : n.type === 'ALERT' ? 'border-red-500' : n.type === 'REMINDER' ? 'border-amber-400' : 'border-slate-300'
                  }`}
                  onClick={() => handleRecentClick(n)}
                  title={n.type === 'APPOINTMENT' ? 'Go to appointment' : 'Go to records'}
                >
                  {/* Icon */}
                  <span>{iconMap[n.type] || <FiBell className="text-blue-400 text-base" />}</span>
                  {/* Main content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className={`font-semibold text-xs ${n.type === 'APPOINTMENT' ? 'text-blue-600 dark:text-blue-300' : n.type === 'ALERT' ? 'text-red-500' : n.type === 'REMINDER' ? 'text-amber-500' : 'text-slate-900 dark:text-slate-100'}`}>{n.type}</span>
                    </div>
                    {getContext(n) && <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{getContext(n)}</div>}
                  </div>
                  {/* Timestamp */}
                  <span className="text-[10px] text-slate-400 dark:text-slate-400 ml-2 whitespace-nowrap">{n.createdAt}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
