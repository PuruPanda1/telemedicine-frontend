// import React, { useEffect, useState, useMemo } from "react";
// import { useLocation } from "react-router-dom";
// import { getMedicalRecords } from "../../services/medicalRecordService";
// import LoadingState from "../../components/common/LoadingState";
// import ErrorState from "../../components/common/ErrorState";
// import LevelTag from "../../components/common/Tag";
// import BaseModal from "../../components/common/BaseModal";
// import { Button } from "@chakra-ui/react";

// const MedicalRecordsPage = () => {
//   const [records, setRecords] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [selectedRecord, setSelectedRecord] = useState(null);
//   const [isDetailOpen, setIsDetailOpen] = useState(false);

//   const fetchRecords = async () => {
//     try {
//       setLoading(true);
//       setError("");
//       const data = await getMedicalRecords();
//       setRecords(data);
//     } catch (err) {
//       console.error(err);
//       setError("Failed to load medical records.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchRecords();
//   }, []);

//   const location = useLocation();

//   const searchQuery = useMemo(() => {
//     try {
//       const params = new URLSearchParams(location.search);
//       return (params.get("search") || "").trim();
//     } catch {
//       return "";
//     }
//   }, [location.search]);

//   const filteredRecords = useMemo(() => {
//     if (!searchQuery) return records;
//     const q = searchQuery.toLowerCase();
//     return records.filter((rec) => {
//       return (
//         (rec.patientName && rec.patientName.toLowerCase().includes(q)) ||
//         (rec.id && rec.id.toLowerCase().includes(q)) ||
//         (rec.diagnosis && rec.diagnosis.toLowerCase().includes(q)) ||
//         (rec.summary && rec.summary.toLowerCase().includes(q)) ||
//         (rec.medicines && rec.medicines.some((m) => m.name.toLowerCase().includes(q)))
//       );
//     });
//   }, [records, searchQuery]);

//   // Refresh when new records are created elsewhere in the app
//   useEffect(() => {
//     const handler = () => fetchRecords();
//     window.addEventListener("medical-record-created", handler);
//     return () => window.removeEventListener("medical-record-created", handler);
//   }, []);

//   const openRecordDetail = (rec) => {
//     setSelectedRecord(rec);
//     setIsDetailOpen(true);
//   };

//   const closeRecordDetail = () => {
//     setIsDetailOpen(false);
//     setSelectedRecord(null);
//   };

//   if (loading) return <LoadingState message="Loading records..." />;
//   if (error) return <ErrorState message={error} onRetry={fetchRecords} />;

//   return (
//     <div className="space-y-4">
//       <p className="text-sm text-slate-600">
//         Consolidated view of visit history and prescriptions you have created.
//       </p>
//       <div className="rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden">
//         <table className="min-w-full text-xs md:text-sm">
//           <thead className="bg-slate-50 text-slate-500">
//             <tr>
//               <th className="px-4 py-3 text-left font-medium">Record</th>
//               <th className="px-4 py-3 text-left font-medium">Patient</th>
//               <th className="px-4 py-3 text-left font-medium">Diagnosis</th>
//               <th className="px-4 py-3 text-left font-medium">Emergency</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredRecords.map((rec) => (
//                 <tr
//                   key={rec.id}
//                   onClick={() => openRecordDetail(rec)}
//                   className="border-t border-slate-100 hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:shadow-lg transform transition-colors transition-shadow duration-150 ease-out cursor-pointer"
//                 >
//                 <td className="px-4 py-3 align-top">
//                   <p className="font-semibold text-slate-900">{rec.id}</p>
//                   <p className="text-xs text-slate-500">{rec.date}</p>
//                 </td>
//                 <td className="px-4 py-3 align-top">
//                   <p className="font-medium text-slate-900">{rec.patientName}</p>
//                 </td>
//                 <td className="px-4 py-3 align-top">
//                   <p className="text-xs text-slate-700 line-clamp-2">
//                     {rec.diagnosis}
//                   </p>
//                   <p className="text-[11px] text-slate-500 mt-0.5">
//                     {rec.summary}
//                   </p>
//                   {rec.medicines && rec.medicines.length > 0 && (
//                     <div className="mt-2 text-xs text-slate-600">
//                       <p className="font-semibold text-slate-800 mb-1">Prescriptions:</p>
//                       <ul className="list-disc list-inside">
//                         {rec.medicines.map((m, i) => (
//                           <li key={i}>{m.name} — {m.dosage} • {m.frequency} • {m.duration}d</li>
//                         ))}
//                       </ul>
//                     </div>
//                   )}
//                 </td>
//                 <td className="px-4 py-3 align-top">
//                   <LevelTag level={rec.emergencyLevel} />
//                 </td>
//               </tr>
//             ))}

//             {/* Record Details Modal */}
//             <BaseModal
//               isOpen={isDetailOpen}
//               onClose={closeRecordDetail}
//               title={selectedRecord ? `${selectedRecord.patientName} — ${selectedRecord.id}` : "Record Details"}
//               footer={
//                 <>
//                   <Button variant="ghost" size="sm" mr={3} onClick={closeRecordDetail}>Close</Button>
//                 </>
//               }
//             >
//               {selectedRecord && (
//                 <div className="space-y-3 text-sm text-slate-700 dark:text-slate-200">
//                   <p><strong>Appointment:</strong> {selectedRecord.appointmentId}</p>
//                   <p><strong>Date:</strong> {selectedRecord.date}</p>
//                   <p><strong>Emergency Level:</strong> <LevelTag level={selectedRecord.emergencyLevel} /></p>
//                   <div>
//                     <p className="font-semibold">Diagnosis / Summary</p>
//                     <p className="text-xs text-slate-600 dark:text-slate-300">{selectedRecord.diagnosis || selectedRecord.summary}</p>
//                   </div>
//                   {selectedRecord.medicines && selectedRecord.medicines.length > 0 && (
//                     <div>
//                       <p className="font-semibold">Prescriptions</p>
//                       <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-300">
//                         {selectedRecord.medicines.map((m, i) => (
//                           <li key={i} className="mb-1">
//                             <div className="text-slate-900 dark:text-slate-100"><strong>{m.name}</strong> — {m.dosage}</div>
//                             <div className="text-xs text-slate-500 dark:text-slate-400">{m.frequency} • {m.duration} days • {m.instructions}</div>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   )}
//                 </div>
//               )}
//             </BaseModal>
//             {filteredRecords.length === 0 && (
//               <tr>
//                 <td
//                   colSpan={4}
//                   className="px-4 py-6 text-center text-xs text-slate-500"
//                 >
//                   {searchQuery ? (
//                     <>No records match "{searchQuery}".</>
//                   ) : (
//                     <>No medical records yet.</>
//                   )}
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default MedicalRecordsPage;
