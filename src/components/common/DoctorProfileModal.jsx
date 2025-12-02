import React, { useEffect, useState } from "react";
import BaseModal from "./BaseModal";
import { Button, FormControl, FormLabel, Input, Select, Textarea, useToast } from "@chakra-ui/react";
import { getDoctor, updateDoctor } from "../../services/doctorService";

const genders = ["Male", "Female", "Other"];

const DoctorProfileModal = ({ isOpen, onClose }) => {
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({});

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      try {
        const doc = getDoctor();
        setForm(doc);
      } finally {
        setLoading(false);
      }
    }
  }, [isOpen]);

  const handleChange = (key, value) => setForm((p) => ({ ...p, [key]: value }));

  const handleSave = async () => {
    try {
      setLoading(true);
      const saved = updateDoctor(form);
      toast({ title: "Profile saved", status: "success", duration: 2000 });
      onClose();
      setForm(saved);
    } catch (err) {
      toast({ title: "Save failed", description: "Could not save profile.", status: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Doctor Profile" footer={<>
      <Button variant="ghost" size="sm" mr={3} onClick={onClose}>Close</Button>
      <Button colorScheme="blue" size="sm" onClick={handleSave} isLoading={loading}>Save</Button>
    </>}>
      {!loading && (
        <div className="space-y-3 text-sm text-slate-700 dark:text-slate-200">
          <div className="grid grid-cols-2 gap-3">
            <FormControl>
              <FormLabel>First name</FormLabel>
              <Input value={form.firstName || ""} onChange={(e) => handleChange("firstName", e.target.value)} />
            </FormControl>
            <FormControl>
              <FormLabel>Last name</FormLabel>
              <Input value={form.lastName || ""} onChange={(e) => handleChange("lastName", e.target.value)} />
            </FormControl>
          </div>

          <FormControl>
            <FormLabel>Email</FormLabel>
            <Input type="email" value={form.email || ""} onChange={(e) => handleChange("email", e.target.value)} />
          </FormControl>

          <div className="grid grid-cols-2 gap-3">
            <FormControl>
              <FormLabel>Phone</FormLabel>
              <Input value={form.phoneNumber || ""} onChange={(e) => handleChange("phoneNumber", e.target.value)} />
            </FormControl>
            <FormControl>
              <FormLabel>Date of birth</FormLabel>
              <Input type="date" value={form.dateOfBirth || ""} onChange={(e) => handleChange("dateOfBirth", e.target.value)} />
            </FormControl>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <FormControl>
              <FormLabel>Gender</FormLabel>
              <Select value={form.gender || ""} onChange={(e) => handleChange("gender", e.target.value)}>
                {genders.map((g) => <option key={g} value={g}>{g}</option>)}
              </Select>
            </FormControl>
            <FormControl>
              <FormLabel>Specialisation</FormLabel>
              <Input value={form.specialisation || ""} onChange={(e) => handleChange("specialisation", e.target.value)} />
            </FormControl>
          </div>

          <FormControl>
            <FormLabel>Address</FormLabel>
            <Textarea value={form.address || ""} onChange={(e) => handleChange("address", e.target.value)} />
          </FormControl>
        </div>
      )}
    </BaseModal>
  );
};

export default DoctorProfileModal;
