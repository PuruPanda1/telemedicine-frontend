import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import DoctorLayout from "../layouts/DoctorLayout";
import DashboardHome from "../pages/Dashboard/DashboardHome";
import AppointmentsPage from "../pages/Appointments/AppointmentsPage";
// import MedicalRecordsPage from "../pages/MedicalRecords/MedicalRecordsPage";
import PrescriptionsPage from "../pages/Prescriptions/PrescriptionsPage";
import DoctorSettingsPage from "../pages/Settings/DoctorSettingsPage";

const DoctorRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/doctor/dashboard" replace />} />
      <Route path="/doctor" element={<DoctorLayout />}>
        <Route path="dashboard" element={<DashboardHome />} />
        <Route path="appointments" element={<AppointmentsPage />} />
        {/* <Route path="records" element={<MedicalRecordsPage />} /> */}
        <Route path="prescriptions" element={<PrescriptionsPage />} />
        <Route path="settings" element={<DoctorSettingsPage />} />
      </Route>
    </Routes>
  );
};

export default DoctorRoutes;
