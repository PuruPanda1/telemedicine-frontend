import React from "react";
import AccountSettingsForm from "../../../components/doctor/settings/AccountSettingsForm";

const DoctorSettingsPage = () => {
  return (
    <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm p-6 space-y-4 text-sm">
      <div>
        <h2 className="text-sm font-semibold">Profile & Account Settings</h2>
        <p className="text-xs text-slate-500">
          Manage your profile and update preferences.
        </p>
      </div>

      <AccountSettingsForm />
    </div>
  );
};

export default DoctorSettingsPage;
