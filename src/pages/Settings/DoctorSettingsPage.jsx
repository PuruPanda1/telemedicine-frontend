import React from "react";
import AccountSettingsForm from "../../components/settings/AccountSettingsForm";

const DoctorSettingsPage = () => {
  return (
    <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm p-6 space-y-4 text-sm text-slate-700 dark:text-slate-200">
      <div>
        <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-1">Profile & Account Settings</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">Manage basic profile information and notification preferences.</p>
      </div>

      <AccountSettingsForm />
    </div>
  );
};

export default DoctorSettingsPage;
