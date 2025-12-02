import { getMedicalRecords, createMedicalRecordForAppointment } from '../src/services/medicalRecordService.js';

(async () => {
  console.log('Records before:', (await getMedicalRecords()).slice(0,2));
  const rec = await createMedicalRecordForAppointment({
    appointmentId: 'APT-TEST',
    patientName: 'Test Patient',
    diagnosis: 'Test diagnosis',
    emergencyLevel: 'LOW',
    medicines: [{ name: 'Med1', dosage: '10mg', frequency: '1', duration: '5', instructions: 'After food' }]
  });
  console.log('Created:', rec);
  console.log('Records after:', (await getMedicalRecords()).slice(0,2));
})();