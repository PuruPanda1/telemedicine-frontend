import React from "react";
import BaseModal from "./BaseModal";
import AccountSettingsForm from "../settings/AccountSettingsForm";

const AccountSettingsModal = ({ isOpen, onClose }) => {
  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Account Settings" footer={null}>
      <AccountSettingsForm onSave={() => {}} />
    </BaseModal>
  );
};

export default AccountSettingsModal;
