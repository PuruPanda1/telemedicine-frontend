
import { Link } from "react-router-dom";
import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function formatDate(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

function buildSummary(diagnosis, prescription) {
  const rx =
    prescription?.items?.length
      ? prescription.items
          .map(
            (it) =>
              `${it.medicineName} (${it.dosage}, ${it.frequency}, ${it.durationDays} days)`
          )
          .join("; ")
      : "No prescription";
  return `${diagnosis || "No diagnosis"} — ${rx}`;
}

export default function MedicalRecordList() {
  const navigate = useNavigate();

  const fallbackRecords = [
    { id: 1, date: "27 Nov 2025", summary: "High BP, mild stress - 3 days rest", _raw: null },
    { id: 2, date: "10 Nov 2025", summary: "Viral fever - Paracetamol given", _raw: null },
  ];

  const [medicalRecords, setMedicalRecords] = useState([]);

  const storedRecords = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("patientMedicalRecords")) || [];
    } catch {
      return [];
    }
  }, []);

  useEffect(() => {
    const fetchMedicalRecordList = async () => {
      try {
        const token = localStorage.getItem("authToken");
        const patientId = localStorage.getItem("patientId");

        const response = await axios.get("http://api-gateway-env.eba-xjwhnq7w.us-east-1.elasticbeanstalk.com/api/records", {
          params: { patientId: Number(patientId) },
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        });

        const transformed = (response.data || []).map((rec) => {
          const id = rec.medicalRecordId ?? rec.consultationId ?? rec.recordId ?? rec.id;
          return {
            id,
            date: formatDate(rec.createdAt),
            summary: buildSummary(rec.diagnosis, rec.prescription),
            _raw: rec, // full original record to pass to detail page
          };
        });

        setMedicalRecords(transformed);
        localStorage.setItem("patientMedicalRecords", JSON.stringify(transformed));
      } catch (error) {
        console.error("Error fetching medical records:", error);
        // Optionally navigate if unauthorized:
        // navigate("/patient/login");
      }
    };

    fetchMedicalRecordList();
  }, [navigate]);

  const recordsToShow =
    medicalRecords.length > 0
      ? medicalRecords
      : storedRecords.length > 0
      ? storedRecords
      : fallbackRecords;

  return (
    <div className="h-screen w-full flex items-center justify-center 
                    bg-gradient-to-br from-[#06213D] via-[#0B2E52] to-[#083657] relative overflow-hidden p-8">
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="w-[500px] h-[500px] bg-blue-400/20 blur-[120px] absolute left-1/3 top-1/6"></div>
        <div className="w-[400px] h-[400px] bg-cyan-300/10 blur-[120px] absolute right-1/4 bottom-1/4"></div>
      </div>

      {/* Main Card */}
      <div className="relative w-full max-w-2xl bg-white/10 backdrop-blur-xl 
                      border border-white/20 shadow-2xl rounded-2xl p-10 text-white">
        <h1 className="text-3xl font-bold mb-8 text-center tracking-wide flex items-center justify-center gap-2">
          📁 Medical Records
        </h1>

        <div className="space-y-5">
          {recordsToShow.map((r) => {
            const idForUrl = r.id;
            return (
              <Link
                key={idForUrl}
                to={`/patient/medical-records/${idForUrl}`}
                state={{ record: r._raw ?? r }} // send full raw record if available; else send transformed
                className="block rounded-xl bg-white/80 text-black p-5 shadow-md 
                           hover:bg-white transition-all border border-gray-200"
              >
                <p className="font-semibold text-lg">{r.date}</p>
                <p className="text-gray-700">{r.summary}</p>
              </Link>
            );
          })}

          {recordsToShow.length === 0 && (
            <div className="text-center text-white/80">No records found for this patient.</div>
          )}
        </div>
      </div>
    </div>
  );
}
