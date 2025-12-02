import React, { useEffect, useState } from "react";
import { FormControl, FormLabel, Input, Select, Textarea, Switch, Button, useToast } from "@chakra-ui/react";
import { getDoctor, updateDoctor } from "../../services/doctorService";
import { getNotificationPrefs, setNotificationPrefs } from "../../services/accountService";

const genders = ["Male", "Female", "Other"];

const AccountSettingsForm = ({ onSave }) => {
  const toast = useToast();
  const [form, setForm] = useState({});
  const [prefs, setPrefs] = useState({ appointments: true, criticalAlerts: true });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const doc = getDoctor();
    setForm(doc);
    const p = getNotificationPrefs();
    setPrefs(p);
  }, []);

  const handleChange = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleSave = async () => {
    try {
      setSaving(true);
      const saved = updateDoctor(form);
      setNotificationPrefs(prefs);
      toast({ title: "Settings saved", status: "success", duration: 2000 });
      if (onSave) onSave(saved);
    } catch (err) {
      toast({ title: "Save failed", status: "error" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4 text-sm text-slate-700 dark:text-slate-200">
      <div className="grid grid-cols-2 gap-3">
        <FormControl>
          <FormLabel className="text-slate-700 dark:text-slate-200">First name</FormLabel>
          <Input value={form.firstName || ""} onChange={(e) => handleChange("firstName", e.target.value)} className="text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 placeholder-slate-400 dark:placeholder-slate-400" />
        </FormControl>
        <FormControl>
          <FormLabel className="text-slate-700 dark:text-slate-200">Last name</FormLabel>
          <Input value={form.lastName || ""} onChange={(e) => handleChange("lastName", e.target.value)} className="text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 placeholder-slate-400 dark:placeholder-slate-400" />
        </FormControl>
      </div>

      <FormControl>
        <FormLabel className="text-slate-700 dark:text-slate-200">Email</FormLabel>
        <Input type="email" value={form.email || ""} onChange={(e) => handleChange("email", e.target.value)} className="text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 placeholder-slate-400 dark:placeholder-slate-400" />
      </FormControl>

      <div className="grid grid-cols-2 gap-3">
        <FormControl>
          <FormLabel className="text-slate-700 dark:text-slate-200">Phone</FormLabel>
          <Input value={form.phoneNumber || ""} onChange={(e) => handleChange("phoneNumber", e.target.value)} className="text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 placeholder-slate-400 dark:placeholder-slate-400" />
        </FormControl>
        <FormControl>
          <FormLabel className="text-slate-700 dark:text-slate-200">Specialisation</FormLabel>
          <Input value={form.specialisation || ""} onChange={(e) => handleChange("specialisation", e.target.value)} className="text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 placeholder-slate-400 dark:placeholder-slate-400" />
        </FormControl>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <FormControl>
          <FormLabel className="text-slate-700 dark:text-slate-200">Date of birth</FormLabel>
          <Input type="date" value={form.dateOfBirth || ""} onChange={(e) => handleChange("dateOfBirth", e.target.value)} className="text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 placeholder-slate-400 dark:placeholder-slate-400" />
        </FormControl>
        <FormControl>
          <FormLabel className="text-slate-700 dark:text-slate-200">Gender</FormLabel>
          <Select value={form.gender || ""} onChange={(e) => handleChange("gender", e.target.value)} className="text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900">
            {genders.map((g) => <option key={g} value={g}>{g}</option>)}
          </Select>
        </FormControl>
      </div>

      <FormControl>
        <FormLabel className="text-slate-700 dark:text-slate-200">Address</FormLabel>
        <Textarea value={form.address || ""} onChange={(e) => handleChange("address", e.target.value)} className="text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 placeholder-slate-400 dark:placeholder-slate-400" />
      </FormControl>

      <div>
        <h3 className="text-sm font-medium mb-2 text-slate-900 dark:text-slate-100">Notification Preferences</h3>
        <div className="flex items-center gap-3">
          <Switch isChecked={prefs.appointments} onChange={(e) => setPrefs((p) => ({ ...p, appointments: e.target.checked }))} />
          <span className="text-sm text-slate-700 dark:text-slate-200">Appointment notifications</span>
        </div>
        <div className="flex items-center gap-3 mt-2">
          <Switch isChecked={prefs.criticalAlerts} onChange={(e) => setPrefs((p) => ({ ...p, criticalAlerts: e.target.checked }))} />
          <span className="text-sm text-slate-700 dark:text-slate-200">Critical alerts</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button colorScheme="blue" size="sm" onClick={handleSave} isLoading={saving}>Save Settings</Button>
      </div>
    </div>
  );
};

export default AccountSettingsForm;
