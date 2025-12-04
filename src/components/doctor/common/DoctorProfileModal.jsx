import React, { useEffect, useState } from "react";
import BaseModal from "./BaseModal";
import {
  Button,
  FormControl,
  FormLabel,
  Input,
  Select,
  Textarea,
  useToast,
} from "@chakra-ui/react";

import {
  getDoctorProfile,
  updateDoctorProfile,
} from "../../../services/doctorService";

const genders = ["Male", "Female", "Other", "UNKNOWN"];

const DoctorProfileModal = ({ isOpen, onClose }) => {
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({});

  /** ---------------------------------------------------------
   * LOAD DOCTOR PROFILE ON OPEN
   * --------------------------------------------------------- */
  useEffect(() => {
    if (!isOpen) return;

    const loadProfile = async () => {
      try {
        setLoading(true);
        const profile = await getDoctorProfile();
        setForm(profile);
      } catch (err) {
        console.error("Failed to load doctor profile", err);
        toast({
          title: "Failed to load profile",
          status: "error",
          duration: 2500,
        });
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [isOpen]);

  const handleChange = (key, value) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  /** ---------------------------------------------------------
   * SAVE DOCTOR PROFILE
   * --------------------------------------------------------- */
  const handleSave = async () => {
    try {
      setLoading(true);

      // Only send updatable fields
      const updates = {
        firstName: form.firstName,
        lastName: form.lastName,
        phoneNumber: form.phoneNumber,
        dateOfBirth: form.dateOfBirth,
        gender: form.gender,
        address: form.address,
        specialisation: form.specialisation,
        email: form.email, // if backend allows editing
      };

      await updateDoctorProfile(updates);

      toast({
        title: "Profile updated successfully",
        status: "success",
        duration: 2000,
      });

      onClose();
    } catch (err) {
      console.error(err);
      toast({
        title: "Failed to save profile",
        status: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Doctor Profile"
      footer={
        <>
          <Button variant="ghost" size="sm" mr={3} onClick={onClose}>
            Close
          </Button>
          <Button
            colorScheme="blue"
            size="sm"
            onClick={handleSave}
            isLoading={loading}
          >
            Save
          </Button>
        </>
      }
    >
      {!loading && (
        <div className="space-y-3 text-sm text-slate-700 dark:text-slate-200">

          {/* First + Last Name */}
          <div className="grid grid-cols-2 gap-3">
            <FormControl>
              <FormLabel>First Name</FormLabel>
              <Input
                value={form.firstName || ""}
                onChange={(e) => handleChange("firstName", e.target.value)}
              />
            </FormControl>

            <FormControl>
              <FormLabel>Last Name</FormLabel>
              <Input
                value={form.lastName || ""}
                onChange={(e) => handleChange("lastName", e.target.value)}
              />
            </FormControl>
          </div>

          {/* Email */}
          <FormControl>
            <FormLabel>Email</FormLabel>
            <Input
              type="email"
              value={form.email || ""}
              onChange={(e) => handleChange("email", e.target.value)}
            />
          </FormControl>

          {/* Phone + DOB */}
          <div className="grid grid-cols-2 gap-3">
            <FormControl>
              <FormLabel>Phone Number</FormLabel>
              <Input
                value={form.phoneNumber || ""}
                onChange={(e) => handleChange("phoneNumber", e.target.value)}
              />
            </FormControl>

            <FormControl>
              <FormLabel>Date of Birth</FormLabel>
              <Input
                type="date"
                value={form.dateOfBirth || ""}
                onChange={(e) => handleChange("dateOfBirth", e.target.value)}
              />
            </FormControl>
          </div>

          {/* Gender + Specialisation */}
          <div className="grid grid-cols-2 gap-3">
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

            <FormControl>
              <FormLabel>Specialisation</FormLabel>
              <Input
                value={form.specialisation || ""}
                onChange={(e) =>
                  handleChange("specialisation", e.target.value)
                }
              />
            </FormControl>
          </div>

          {/* Address */}
          <FormControl>
            <FormLabel>Address</FormLabel>
            <Textarea
              value={form.address || ""}
              onChange={(e) => handleChange("address", e.target.value)}
            />
          </FormControl>
        </div>
      )}
    </BaseModal>
  );
};

export default DoctorProfileModal;
