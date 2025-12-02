
import { useLocation, useParams } from "react-router-dom";
import { useMemo } from "react";

function formatDate(isoOrText) {
  if (!isoOrText) return "—";
  // If already human form like "27 Nov 2025", keep as-is
  if (!/^\d{4}-\d{2}-\d{2}T/.test(isoOrText)) return isoOrText;
  try {
    const d = new Date(isoOrText);
    return d.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return isoOrText;
  }
}

function normalizeRecord(incoming) {
  // Handles both: raw API object and your previous mocked shape
  if (!incoming) return null;

  // Raw API example:
  // {
  //   consultationId, createdAt, diagnosis, prescription: { items: [...] }
  // }
  const isApiShape =
    "createdAt" in incoming || "diagnosis" in incoming || "prescription" in incoming;

  if (isApiShape) {
    const {
      createdAt,
      diagnosis,
      prescription,
      medicalRecordId,
      consultationId,
      doctorId,
      patientId,
    } = incoming;

    const notes = [];
    if (diagnosis) notes.push(diagnosis);

    // You could push additional server-provided notes here if available:
    // if (incoming.notes) notes.push(...incoming.notes);

    const prescriptions =
      prescription?.items?.map((it) => ({
        name: it.medicineName ?? "—",
        variant: it.dosage ?? "—",
        frequency: it.frequency ?? "—",
        duration: it.durationDays != null ? `${it.durationDays} days` : "—",
      })) ?? [];

    return {
      id: medicalRecordId ?? consultationId ?? incoming.id ?? null,
      date: formatDate(createdAt),
      notes,
      prescriptions,
      _meta: { doctorId, patientId },
      _raw: incoming,
    };
  }

  // Fallback for your previous mocked shape
  return {
    id: incoming.id ?? null,
    date: incoming.date ?? "—",
    notes: incoming.notes ?? [],
    prescriptions: incoming.prescriptions ?? [],
    _raw: incoming,
  };
}

export default function MedicalRecord() {
  const { id } = useParams();
  const location = useLocation();

  // Prefer state from Link; otherwise recover from localStorage by id
  const recordFromState = location.state?.record;

  const recoveredRecord = useMemo(() => {
    if (recordFromState) return recordFromState;

    try {
      const stored = JSON.parse(localStorage.getItem("patientMedicalRecords")) || [];
      // Find by id matching stored transformed structures (which have _raw inside)
      const match =
        stored.find((r) => String(r.id) === String(id)) ||
        stored
          .map((r) => r._raw ?? r)
          .find((raw) => {
            const rid = raw?.medicalRecordId ?? raw?.consultationId ?? raw?.id;
            return String(rid) === String(id);
          });
      return match || null;
    } catch {
      return null;
    }
  }, [recordFromState, id]);

  const record = useMemo(() => normalizeRecord(recoveredRecord), [recoveredRecord]);

  return (
    <div className="h-screen w-full flex items-center justify-center 
                    bg-gradient-to-br from-[#06213D] via-[#0B2E52] to-[#083657] relative overflow-hidden p-6">
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="w-[550px] h-[550px] bg-blue-400/20 blur-[120px] rounded-full absolute left-1/3 top-1/5"></div>
        <div className="w-[450px] h-[450px] bg-cyan-300/10 blur-[120px] rounded-full absolute right-1/5 bottom-1/4"></div>
      </div>

      {/* Medical Record Card */}
      <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 
                      shadow-2xl rounded-2xl p-10 max-w-3xl w-full text-white">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold tracking-wide">Medical Record</h1>
          <p className="text-lg font-semibold opacity-80">{record?.date ?? "—"}</p>
        </div>

        {!record ? (
          <div className="bg-white/15 backdrop-blur-xl p-5 rounded-xl">
            <p className="opacity-90">Unable to load the medical record.</p>
            <p className="opacity-70 text-sm mt-2">
              Try navigating back to the records list and opening this record again.
            </p>
          </div>
        ) : (
          <>
            {/* Notes Section */}
            <div className="bg-white/15 backdrop-blur-xl p-5 rounded-xl mb-8">
              <h2 className="font-semibold text-lg mb-2">Diagnosis / Notes</h2>
              {record.notes?.length ? (
                <ul className="list-disc ml-6 space-y-1">
                  {record.notes.map((item, i) => (
                    <li key={i} className="opacity-90">
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="opacity-80">No notes available.</p>
              )}
            </div>

            {/* Prescription Table */}
            <div className="bg-white/15 backdrop-blur-xl p-5 rounded-xl">
              <h2 className="font-semibold text-lg mb-3">Prescriptions</h2>

              {record.prescriptions?.length ? (
                <table className="w-full text-left text-white/90">
                  <thead>
                    <tr className="border-b border-white/20">
                      <th className="py-2">Medicine</th>
                      <th>Variant</th>
                      <th>Frequency</th>
                      <th>Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {record.prescriptions.map((med, i) => (
                      <tr key={i} className="border-b border-white/10">
                        <td className="py-2">{med.name}</td>
                        <td>{med.variant}</td>
                        <td>{med.frequency}</td>
                        <td>{med.duration}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="opacity-80">No prescriptions recorded.</p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
