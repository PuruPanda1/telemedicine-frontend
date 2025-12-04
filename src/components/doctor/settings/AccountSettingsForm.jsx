import React, { useEffect, useState } from "react";
import {
  FormControl,
  FormLabel,
  Input,
  Select,
  Textarea,
  Switch,
  Button,
  useToast,
} from "@chakra-ui/react";

import { getDoctorProfile, updateDoctorProfile } from "../../../services/doctorService";
import { getNotificationPrefs, setNotificationPrefs } from "../../../services/accountService";

const genders = ["Male", "Female", "Other", "UNKNOWN"];

const AccountSettingsForm = () => {
  const toast = useToast();
  const [form, setForm] = useState({});
  const [prefs, setPrefs] = useState({ appointments: true, criticalAlerts: true });
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load doctor profile from API
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const profile = await getDoctorProfile();
        setForm(profile);

        const storedPrefs = getNotificationPrefs();
        setPrefs(storedPrefs);
      } catch (err) {
        console.error("Failed to load profile", err);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      // Only send fields that exist
      const updates = {
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        phoneNumber: form.phoneNumber,
        dateOfBirth: form.dateOfBirth,
        gender: form.gender,
        address: form.address,
        specialisation: form.specialisation,
      };

      await updateDoctorProfile(updates);
      setNotificationPrefs(prefs);

      toast({
        title: "Profile updated",
        status: "success",
        duration: 2000,
      });
    } catch (err) {
      console.error(err);
      toast({
        title: "Failed to save settings",
        status: "error",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-sm text-slate-500">Loading profile...</p>;

  return (
    <div className="space-y-4 text-sm text-slate-700 dark:text-slate-200">
      <div className="grid grid-cols-2 gap-3">
        <FormControl>
          <FormLabel>First name</FormLabel>
          <Input
            value={form.firstName || ""}
            onChange={(e) => handleChange("firstName", e.target.value)}
          />
        </FormControl>

        <FormControl>
          <FormLabel>Last name</FormLabel>
          <Input
            value={form.lastName || ""}
            onChange={(e) => handleChange("lastName", e.target.value)}
          />
        </FormControl>
      </div>

      <FormControl>
        <FormLabel>Email</FormLabel>
        <Input
          type="email"
          value={form.email || ""}
          onChange={(e) => handleChange("email", e.target.value)}
        />
      </FormControl>

      <div className="grid grid-cols-2 gap-3">
        <FormControl>
          <FormLabel>Phone Number</FormLabel>
          <Input
            value={form.phoneNumber || ""}
            onChange={(e) => handleChange("phoneNumber", e.target.value)}
          />
        </FormControl>

        <FormControl>
          <FormLabel>Specialisation</FormLabel>
          <Input
            value={form.specialisation || ""}
            onChange={(e) => handleChange("specialisation", e.target.value)}
          />
        </FormControl>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <FormControl>
          <FormLabel>Date of Birth</FormLabel>
          <Input
            type="date"
            value={form.dateOfBirth || ""}
            onChange={(e) => handleChange("dateOfBirth", e.target.value)}
          />
        </FormControl>

        <FormControl>
          <FormLabel>Gender</FormLabel>
          <Select
            value={form.gender || ""}
            onChange={(e) => handleChange("gender", e.target.value)}
          >
            {genders.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </Select>
        </FormControl>
      </div>

      <FormControl>
        <FormLabel>Address</FormLabel>
        <Textarea
          value={form.address || ""}
          onChange={(e) => handleChange("address", e.target.value)}
        />
      </FormControl>

      <div className="flex items-center gap-3">
        <Button colorScheme="blue" size="sm" onClick={handleSave} isLoading={saving}>
          Save Settings
        </Button>
      </div>
    </div>
  );
};

export default AccountSettingsForm;
