// src/components/appointments/AppointmentActions.jsx
import React from "react";
import { Button } from "@chakra-ui/react";

const AppointmentActions = ({ status, onAccept, onReject, onAddRecord }) => {
  const normalized = status?.toLowerCase();

  return (
    <div className="flex flex-wrap gap-2 justify-end">
      {normalized === "pending" && (
        <>
          <Button size="xs" colorScheme="green" onClick={onAccept}>
            Accept
          </Button>

          <Button size="xs" colorScheme="red" onClick={onReject}>
            Reject
          </Button>
        </>
      )}

      {normalized === "accepted" && (
        <Button size="xs" colorScheme="blue" onClick={onAddRecord}>
          Add Medical Record
        </Button>
      )}
    </div>
  );
};

export default AppointmentActions;
