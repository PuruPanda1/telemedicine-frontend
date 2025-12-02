export const mockAppointments = [
  {
    id: "APT-1001",
    patientName: "John Doe",
    patientAge: 42,
    gender: "Male",
    complaint: "Chest pain & shortness of breath",
    date: "2025-11-28",
    time: "10:30",
    status: "PENDING", // PENDING | ACCEPTED | REJECTED | COMPLETED
    emergencyLevel: "HIGH", // LOW | MEDIUM | HIGH | CRITICAL
  },
  {
    id: "APT-1002",
    patientName: "Sarah Lee",
    patientAge: 29,
    gender: "Female",
    complaint: "Follow-up for hypertension",
    date: "2025-11-28",
    time: "11:00",
    status: "ACCEPTED",
    emergencyLevel: "MEDIUM",
  },
  {
    id: "APT-1003",
    patientName: "Rahul Kumar",
    patientAge: 54,
    gender: "Male",
    complaint: "Diabetes checkup & lab review",
    date: "2025-11-29",
    time: "09:15",
    status: "PENDING",
    emergencyLevel: "LOW",
  },
];

export const mockRecords = [
  {
    id: "REC-2001",
    appointmentId: "APT-0901",
    patientName: "John Doe",
    date: "2025-11-20",
    diagnosis: "Stable angina",
    emergencyLevel: "HIGH",
    summary: "Advised lifestyle modifications and prescribed beta-blockers.",
  },
  {
    id: "REC-2002",
    appointmentId: "APT-0902",
    patientName: "Sarah Lee",
    date: "2025-11-18",
    diagnosis: "Primary hypertension",
    emergencyLevel: "MEDIUM",
    summary: "BP controlled with current medication, follow-up in 1 month.",
  },
];

export const mockStats = {
  todayAppointments: 8,
  pendingApprovals: 3,
  activePatients: 120,
  criticalAlerts: 2,
};

export const mockNotifications = [
  {
    id: "NTF-1",
    type: "APPOINTMENT",
    appointmentId: "APT-1001",
    createdAt: "Just now",
    read: false,
  },
  {
    id: "NTF-2",
    type: "ALERT",
    createdAt: "5 min ago",
    read: false,
  },
  {
    id: "NTF-3",
    type: "REMINDER",
    appointmentId: "APT-1003",
    createdAt: "30 min ago",
    read: true,
  },
];
