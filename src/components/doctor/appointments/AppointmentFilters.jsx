import React from "react";
import { APPOINTMENT_STATUS, EMERGENCY_LEVELS } from "../../../utils/constants";

const AppointmentFilters = ({ filters, onChange }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...filters, [name]: value });
  };

  return (
    <div className="flex flex-wrap items-center gap-2 mb-3">
      <input
        name="search"
        value={filters.search}
        onChange={handleChange}
        placeholder="Search by patient name..."
        className="rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs text-slate-700 dark:text-slate-200"
      />

      <select
        name="status"
        value={filters.status}
        onChange={handleChange}
        className="rounded-full border px-3 py-1.5 text-xs"
      >
        <option value="">All Status</option>
        <option value="Pending">Pending</option>
        <option value="Accepted">Accepted</option>
        <option value="Cancelled">Cancelled</option>
      </select>

      <select
        name="emergency"
        value={filters.emergency}
        onChange={handleChange}
        className="rounded-full border px-3 py-1.5 text-xs"
      >
        <option value="">All Emergency Levels</option>
        {EMERGENCY_LEVELS.map((lvl) => (
          <option key={lvl} value={lvl}>
            {lvl}
          </option>
        ))}
      </select>
    </div>
  );
};

export default AppointmentFilters;
