import React from "react";
import axios from "axios";
import { EMERGENCY_LEVELS } from "../../utils/constants";

const PrescriptionForm = ({ form, onChange, selectedAppointment, onSuccess }) => {

  const handleTopLevelChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...form, [name]: value });
  };

  const handleMedicineChange = (idx, field, value) => {
    const medicines = form.medicines ? [...form.medicines] : [];
    medicines[idx] = { ...medicines[idx], [field]: value };
    onChange({ ...form, medicines });
  };

  const addMedicine = () => {
    const medicines = form.medicines ? [...form.medicines] : [];
    medicines.push({ name: "", dosage: "", frequency: "", duration: "", instructions: "" });
    onChange({ ...form, medicines });
  };

  const removeMedicine = (idx) => {
    const medicines = form.medicines ? [...form.medicines] : [];
    medicines.splice(idx, 1);
    onChange({ ...form, medicines });
  };

  /** ------------------------------------------------------
   * SUBMIT PRESCRIPTION TO API
   * ------------------------------------------------------ */
  const submitPrescription = async () => {
    try {
      const token = localStorage.getItem("authToken");
      const doctorId = Number(localStorage.getItem("doctorId"));

      // const token = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJwdXJhYm1vZGkxOTk1QGdtYWlsLmNvbSIsInJvbGUiOiJET0NUT1IiLCJpYXQiOjE3NjQ2OTM2NzMsImV4cCI6MTc2NDY5NTQ3M30.TkUVqRLtTW0jRCEoBKmC2Y1pMzt2XNGf_GmRZH0-Kow"
      // const doctorId = 1;

      if (!token) {
        alert("Missing authentication token!");
        return;
      }

      console.log(selectedAppointment);

      const payload = {
        consultationId: selectedAppointment?.appointmentId,
        patientId: selectedAppointment?.patientId,
        doctorId: doctorId,
        diagnosis: form.diagnosis,
        prescription: {
          items: form.medicines.map((m) => ({
            medicineName: m.name,
            dosage: m.dosage,
            frequency: m.frequency,
            durationDays: Number(m.duration),
          })),
        },
      };

      await axios.post("http://api-gateway-env.eba-xjwhnq7w.us-east-1.elasticbeanstalk.com/api/records", payload, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,     // 🔥 TOKEN ADDED HERE
        },
      });

      if (onSuccess) onSuccess();

    } catch (err) {
      console.error("Failed to save prescription:", err);
      alert("Failed to save prescription. Check console for details.");
    }
  };

  return (
    <div className="space-y-4 text-slate-700 dark:text-slate-200">

      {/* DIAGNOSIS */}
      <div>
        <label className="text-xs font-medium block mb-1">Diagnosis / Visit Summary</label>
        <textarea
          name="diagnosis"
          value={form.diagnosis}
          onChange={handleTopLevelChange}
          rows={3}
          className="w-full rounded-xl border px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800"
          placeholder="Describe the diagnosis..."
        />
      </div>

      {/* MEDICINES */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium">Medicines</label>
          <button type="button" onClick={addMedicine} className="text-xs text-blue-600">+ Add medicine</button>
        </div>

        {form.medicines && form.medicines.length > 0 ? (
          form.medicines.map((m, idx) => (
            <div key={idx} className="rounded-xl border p-3 bg-slate-50 dark:bg-slate-800">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-medium block mb-1">Name</label>
                  <input
                    value={m.name}
                    onChange={(e) => handleMedicineChange(idx, "name", e.target.value)}
                    className="w-full rounded-xl border px-3 py-2 text-sm bg-white dark:bg-slate-900"
                    placeholder="e.g., Metformin"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium block mb-1">Dosage</label>
                  <input
                    value={m.dosage}
                    onChange={(e) => handleMedicineChange(idx, "dosage", e.target.value)}
                    className="w-full rounded-xl border px-3 py-2 text-sm bg-white dark:bg-slate-900"
                    placeholder="e.g., 500mg"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium block mb-1">Frequency</label>
                  <input
                    value={m.frequency}
                    onChange={(e) => handleMedicineChange(idx, "frequency", e.target.value)}
                    className="w-full rounded-xl border px-3 py-2 text-sm bg-white dark:bg-slate-900"
                    placeholder="e.g., Twice a day"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                <div>
                  <label className="text-xs font-medium block mb-1">Duration (days)</label>
                  <input
                    value={m.duration}
                    onChange={(e) => handleMedicineChange(idx, "duration", e.target.value)}
                    className="w-full rounded-xl border px-3 py-2 text-sm bg-white dark:bg-slate-900"
                    placeholder="e.g., 30"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium block mb-1">Instructions</label>
                  <input
                    value={m.instructions}
                    onChange={(e) => handleMedicineChange(idx, "instructions", e.target.value)}
                    className="w-full rounded-xl border px-3 py-2 text-sm bg-white dark:bg-slate-900"
                    placeholder="e.g., After food"
                  />
                </div>
              </div>

              <div className="mt-2 text-right">
                <button type="button" onClick={() => removeMedicine(idx)} className="text-xs text-red-600">Remove</button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-xs text-slate-500">No medicines added yet.</p>
        )}
      </div>

      {/* EMERGENCY LEVEL */}
      <div>
        <label className="text-xs font-medium block mb-1">Emergency Level</label>
        <select
          name="emergencyLevel"
          value={form.emergencyLevel}
          onChange={handleTopLevelChange}
          className="w-full rounded-xl border px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800"
        >
          {EMERGENCY_LEVELS.map((level) => (
            <option key={level} value={level}>{level}</option>
          ))}
        </select>
      </div>

      {/* SUBMIT BUTTON */}
      <div className="pt-4 text-right">
        <button
          onClick={submitPrescription}
          className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm hover:bg-blue-700"
        >
          Submit Prescription
        </button>
      </div>
    </div>
  );
};

export default PrescriptionForm;
