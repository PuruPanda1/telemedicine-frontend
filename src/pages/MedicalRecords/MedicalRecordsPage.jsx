import React, { useEffect, useState, useMemo } from "react";
import { useLocation } from "react-router-dom";
import LoadingState from "../../components/common/LoadingState";
import ErrorState from "../../components/common/ErrorState";
import LevelTag from "../../components/common/Tag";
import BaseModal from "../../components/common/BaseModal";
import { Button } from "@chakra-ui/react";
import axios from "axios";

const MedicalRecordsPage = () => {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedRecord, setSelectedRecord] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);

    const fetchRecords = async () => {
        try {
            setLoading(true);
            setError("");

            // const doctorId = 1; // or from localStorage
            // const token = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJwdXJhYm1vZGkxOTk1QGdtYWlsLmNvbSIsInJvbGUiOiJET0NUT1IiLCJpYXQiOjE3NjQ2OTY1NjYsImV4cCI6MTc2NDY5ODM2Nn0.BPz0FiyBxhjVO6avutmtcyNfmkzzSGvka_YY-kq5x5o";

            const token = localStorage.getItem("authToken");
            const doctorId = localStorage.getItem("doctorId");

            const response = await axios.get(
                `http://api-gateway-env.eba-xjwhnq7w.us-east-1.elasticbeanstalk.com/api/records/doctor`,
                {
                    params: { doctorId },
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setRecords(response.data);
        } catch (err) {
            console.error(err);
            setError("Failed to load medical records.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRecords();
    }, []);

    const location = useLocation();

    const searchQuery = useMemo(() => {
        try {
            const params = new URLSearchParams(location.search);
            return (params.get("search") || "").trim().toLowerCase();
        } catch {
            return "";
        }
    }, [location.search]);

    const filteredRecords = useMemo(() => {
        if (!searchQuery) return records;

        return records.filter((rec) => {
            const diagnosisMatch = rec.diagnosis?.toLowerCase().includes(searchQuery);
            const consultationMatch = rec.consultationId
                ?.toString()
                .includes(searchQuery);
            const medicineMatch = rec.prescription?.items?.some((i) =>
                i.medicineName.toLowerCase().includes(searchQuery)
            );

            return diagnosisMatch || consultationMatch || medicineMatch;
        });
    }, [records, searchQuery]);

    const openRecordDetail = (rec) => {
        setSelectedRecord(rec);
        setIsDetailOpen(true);
    };

    const closeRecordDetail = () => {
        setSelectedRecord(null);
        setIsDetailOpen(false);
    };

    if (loading) return <LoadingState message="Loading records..." />;
    if (error) return <ErrorState message={error} onRetry={fetchRecords} />;

    return (
        <div className="space-y-4">
            <p className="text-sm text-slate-600">
                Medical records created from your consultations.
            </p>

            <div className="rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden">
                <table className="min-w-full text-xs md:text-sm">
                    <thead className="bg-slate-50 text-slate-500">
                        <tr>
                            <th className="px-4 py-3">Record ID</th>
                            <th className="px-4 py-3">Consultation</th>
                            <th className="px-4 py-3">Diagnosis</th>
                            <th className="px-4 py-3">Created</th>
                        </tr>
                    </thead>

                    <tbody className="text-center">
                        {filteredRecords.map((rec) => (
                            <tr
                                key={rec.medicalRecordId}
                                onClick={() => openRecordDetail(rec)}
                                className="border-t border-slate-100 hover:bg-blue-50 cursor-pointer"
                            >
                                <td className="px-4 py-3 font-semibold">
                                    {rec.medicalRecordId}
                                </td>

                                <td className="px-4 py-3">
                                    Consultation #{rec.consultationId}
                                </td>

                                <td className="px-4 py-3">
                                    {rec.diagnosis}
                                    {rec.prescription?.items?.length > 0 && (
                                        <div className="text-[11px] mt-1 text-slate-500">
                                            {rec.prescription.items.length} medicine(s)
                                        </div>
                                    )}
                                </td>

                                <td className="px-4 py-3">
                                    {new Date(rec.createdAt).toLocaleString()}
                                </td>
                            </tr>
                        ))}

                        {filteredRecords.length === 0 && (
                            <tr>
                                <td colSpan={4} className="text-center py-6 text-xs text-slate-500">
                                    {searchQuery
                                        ? `No records match "${searchQuery}"`
                                        : "No medical records available."}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* ===== RECORD DETAILS MODAL ===== */}
            <BaseModal
                isOpen={isDetailOpen}
                onClose={closeRecordDetail}
                title={
                    selectedRecord
                        ? `Record #${selectedRecord.medicalRecordId}`
                        : "Record Details"
                }
                footer={
                    <Button size="sm" variant="ghost" onClick={closeRecordDetail}>
                        Close
                    </Button>
                }
            >
                {selectedRecord && (
                    <div className="space-y-3 text-sm">
                        <p>
                            <strong>Consultation:</strong> {selectedRecord.consultationId}
                        </p>

                        <p>
                            <strong>Doctor ID:</strong> {selectedRecord.doctorId}
                        </p>

                        <p>
                            <strong>Patient ID:</strong> {selectedRecord.patientId}
                        </p>

                        <p>
                            <strong>Created:</strong>{" "}
                            {new Date(selectedRecord.createdAt).toLocaleString()}
                        </p>

                        <div>
                            <strong>Diagnosis:</strong>
                            <p className="text-slate-600">{selectedRecord.diagnosis}</p>
                        </div>

                        {selectedRecord.prescription?.items?.length > 0 && (
                            <div>
                                <strong>Prescriptions</strong>
                                <ul className="list-disc list-inside text-xs mt-1">
                                    {selectedRecord.prescription.items.map((item, index) => (
                                        <li key={index}>
                                            <strong>{item.medicineName}</strong> — {item.dosage} —{" "}
                                            {item.frequency} — {item.durationDays} days
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                )}
            </BaseModal>
        </div>
    );
};

export default MedicalRecordsPage;
