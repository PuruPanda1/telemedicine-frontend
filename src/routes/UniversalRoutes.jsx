import { Routes, Route, Navigate } from "react-router-dom";
import PatientDashboard from "../pages/patient/PatientDashboard";
import PatientProfile from "../pages/patient/PatientProfile";
import UploadHealthData from "../pages/patient/UploadHealthData";
import PatientAppointment from "../pages/patient/PatientAppointment";
import AppointmentStatus from "../pages/patient/Appointments";
import MedicalRecordList from "../pages/patient/MedicalRecordList";
import MedicalRecord from "../pages/patient/MedicalRecord";
import DashboardHome from "../pages/doctor/Dashboard/DashboardHome";
import AppointmentsPage from "../pages/doctor/Appointments/AppointmentsPage";
import MedicalRecordsPage from "../pages/doctor/MedicalRecords/MedicalRecordsPage";
import PrescriptionsPage from "../pages/doctor/Prescriptions/PrescriptionsPage";
import DoctorSettingsPage from "../pages/doctor/Settings/DoctorSettingsPage";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import ProtectedRoute from "../shared/ProtectedRoute";
import PatientLayout from "../components/patient/PatientLayout";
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
