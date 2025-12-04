import React, { useMemo } from "react";
import { useLocation } from "react-router-dom";

const PrescriptionsPage = () => {
  const location = useLocation();
  const query = useMemo(() => {
    try {
      const p = new URLSearchParams(location.search);
      return (p.get("search") || "").trim();
    } catch {
      return "";
    }
  }, [location.search]);

  return (
    <div className="rounded-2xl bg-white border border-slate-100 shadow-sm p-6 text-sm text-slate-600">
      {query ? (
        <div>
          <p className="mb-2">Searching prescriptions for "<strong>{query}</strong>"</p>
          <p className="text-xs text-slate-500">Prescriptions derive from medical records. Try searching on the Medical Records page for patient names or medication names.</p>
        </div>
      ) : (
        <>
          This page can later show a summary list of prescriptions per patient, exports, etc.
          For now, prescriptions are created from the Appointments page via "Add Medical Record".
        </>
      )}
    </div>
  );
};

export default PrescriptionsPage;
