import { Routes, Route, Navigate } from "react-router-dom";
import PatientDashboard from "../pages/PatientDashboard";
import PatientProfile from "../pages/PatientProfile";
import UploadHealthData from "../pages/UploadHealthData";
import PatientAppointment from "../pages/PatientAppointment";
import AppointmentStatus from "../pages/Appointments";
import MedicalRecordList from "../pages/MedicalRecordList";
import MedicalRecord from "../pages/MedicalRecord";
import DashboardHome from "../pages/Dashboard/DashboardHome";
import AppointmentsPage from "../pages/Appointments/AppointmentsPage";
import MedicalRecordsPage from "../pages/MedicalRecords/MedicalRecordsPage";
import PrescriptionsPage from "../pages/Prescriptions/PrescriptionsPage";
import DoctorSettingsPage from "../pages/Settings/DoctorSettingsPage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import ProtectedRoute from "../shared/ProtectedRoute";
import PatientLayout from "../components/PatientLayout";
import DoctorLayout from "../layouts/DoctorLayout";

// Shared login + register

// Patient


export default function UniversalRoutes() {
  return (
    <Routes>
      {/* Default → Login */}
      <Route path="/" element={<Navigate to="/login" />} />

      {/* Shared AUTH pages */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* ---------------------- PATIENT ROUTES ---------------------- */}
      <Route
        path="/patient"
        element={
          <ProtectedRoute role="PATIENT">
            <PatientLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<PatientDashboard />} />
        <Route path="profile" element={<PatientProfile />} />
        <Route path="upload" element={<UploadHealthData />} />
        {/* <Route path="notifications" element={<PatientNotifications />} /> */}
        <Route path="appointment" element={<PatientAppointment />} />
        <Route path="appointments" element={<AppointmentStatus />} />
        <Route path="medical-records" element={<MedicalRecordList />} />
        <Route path="medical-records/:id" element={<MedicalRecord />} />
      </Route>

      {/* ---------------------- DOCTOR ROUTES ---------------------- */}
      <Route
        path="/doctor"
        element={
          <ProtectedRoute role="DOCTOR">
            <DoctorLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<DashboardHome />} />
        <Route path="appointments" element={<AppointmentsPage />} />
        <Route path="records" element={<MedicalRecordsPage />} />
        <Route path="prescriptions" element={<PrescriptionsPage />} />
        <Route path="settings" element={<DoctorSettingsPage />} />
      </Route>
    </Routes>
  );
}
