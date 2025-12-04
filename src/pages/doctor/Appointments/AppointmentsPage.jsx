// src/pages/doctor/AppointmentsPage.jsx
import React, { useMemo, useState } from "react";
import AppointmentFilters from "../../../components/doctor/appointments/AppointmentFilters";
import AppointmentTable from "../../../components/doctor/appointments/AppointmentTable";
import LoadingState from "../../../components/doctor/common/LoadingState";
import ErrorState from "../../../components/doctor/common/ErrorState";
import BaseModal from "../../../components/doctor/common/BaseModal";
import PrescriptionForm from "../../../components/doctor/prescriptions/PrescriptionForm";
import ConfirmDialog from "../../../components/doctor/common/ConfirmDialog";
import { useAppointments } from "../../../hooks/useAppointments";
import { Button, useToast } from "@chakra-ui/react";
import { createPrescriptionRecord } from "../../../services/medicalRecordService";

const AppointmentsPage = () => {
  const toast = useToast();
  const { appointments, loading, error, refresh, changeStatus } = useAppointments();

  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [isAcceptOpen, setIsAcceptOpen] = useState(false);
  const [isCancelOpen, setIsCancelOpen] = useState(false);
  const [isRecordModal, setIsRecordModal] = useState(false);

  const [prescriptionForm, setPrescriptionForm] = useState({
    diagnosis: "",
    medicines: [],
  });
  // Accept
  const handleAccept = (apt) => {
    setSelectedAppointment(apt);
    setIsAcceptOpen(true);
  };

  const confirmAccept = async () => {
    await changeStatus(selectedAppointment.appointmentId, "Accepted");
    setIsAcceptOpen(false);
    toast({
      title: "Appointment Accepted",
      status: "success",
    });
  };

  // Cancel
  const handleReject = (apt) => {
    setSelectedAppointment(apt);
    setIsCancelOpen(true);
  };

  const confirmCancel = async () => {
    await changeStatus(selectedAppointment.appointmentId, "Rejected");
    setIsCancelOpen(false);
    toast({
      title: "Appointment Cancelled",
      status: "info",
    });
  };

  // Add Record
  const handleAddRecord = (apt) => {
    setSelectedAppointment(apt);
    setPrescriptionForm({
      diagnosis: "",
      medicines: [],
    });
    setIsRecordModal(true);
  };

  if (loading) return <LoadingState message="Loading..." />;
  if (error) return <ErrorState message={error} onRetry={refresh} />;

  return (
    <div className="space-y-4">
      <AppointmentTable
        appointments={appointments}
        onAccept={handleAccept}
        onReject={handleReject}
        onAddRecord={handleAddRecord}
      />

      {/* Accept Dialog */}
      <ConfirmDialog
        isOpen={isAcceptOpen}
        onClose={() => setIsAcceptOpen(false)}
        onConfirm={confirmAccept}
        title="Accept Appointment?"
        confirmText="Accept"
      />

      {/* Cancel Dialog */}
      <ConfirmDialog
        isOpen={isCancelOpen}
        onClose={() => setIsCancelOpen(false)}
        onConfirm={confirmCancel}
        title="Reject  Appointment?"
        confirmText="Reject"
        isDanger
      />

      {/* Add Medical Record Modal */}
      <BaseModal
        isOpen={isRecordModal}
        onClose={() => setIsRecordModal(false)}
        title="Add Medical Record"
      >
        <PrescriptionForm
          form={prescriptionForm}
          onChange={setPrescriptionForm}
          selectedAppointment={selectedAppointment}
          onSuccess={async () => {
            // 1. Close the modal
            setIsRecordModal(false);

            // 2. Change appointment status to COMPLETED
            await changeStatus(selectedAppointment.appointmentId, "Completed");

            // 3. Show success message
            toast({
              title: "Medical record added",
              description: "Appointment marked as completed.",
              status: "success",
              duration: 3000,
            });

            // 4. Refresh appointments list
            refresh();
          }}
        />



      </BaseModal>
    </div>
  );
};

export default AppointmentsPage;
