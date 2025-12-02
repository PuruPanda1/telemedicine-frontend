// src/components/appointments/AppointmentTable.jsx
import React from "react";
import AppointmentActions from "./AppointmentActions";

const AppointmentTable = ({ appointments, onAccept, onReject, onAddRecord }) => {
  return (
    <div className="rounded-2xl bg-white border shadow-sm overflow-hidden">
      <table className="min-w-full text-xs md:text-sm">
        <thead>
          <tr>
            <th className="px-4 py-3">Appointment</th>
            <th className="px-4 py-3">Patient</th>
            <th className="px-4 py-3">Reason</th>
            <th className="px-4 py-3">Priority</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {appointments.map((apt) => (

            <tr key={apt.appointmentId} className="border-t">
              <td className="px-4 py-3 text-center">
                <p className="font-semibold">#{apt.appointmentId}</p>
                <p className="text-xs">{apt.appointmentDate} • {apt.appointmentSlot}</p>
              </td>

              <td className="px-4 py-3 text-center">{apt.patientName}</td>

              <td className="px-4 py-3 text-center text-xs">{apt.reason}</td>

              <td className="px-4 py-3 text-center">{apt.priority || "Normal"}</td>

              <td className="px-4 py-3 text-center">{apt.status}</td>

              <td className="px-4 py-3 text-right">
                <AppointmentActions
                  status={apt.status}
                  onAccept={() => onAccept(apt)}
                  onReject={() => onReject(apt)}
                  onAddRecord={() => onAddRecord(apt)}
                />
              </td>
            </tr>

          ))}

          {appointments.length === 0 && (
            <tr>
              <td colSpan={6} className="px-4 py-6 text-center text-xs text-slate-500">
                No appointments found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AppointmentTable;
