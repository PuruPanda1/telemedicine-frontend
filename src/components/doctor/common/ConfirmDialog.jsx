import React from "react";
import {
  AlertDialog,
  AlertDialogOverlay,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogBody,
  AlertDialogFooter,
  Button,
} from "@chakra-ui/react";

const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title = "Are you sure?",
  description = "Please confirm your action.",
  confirmText = "Confirm",
  cancelText = "Cancel",
  isDanger = false,
}) => {
  const cancelRef = React.useRef();

  return (
    <AlertDialog
      isOpen={isOpen}
      leastDestructiveRef={cancelRef}
      onClose={onClose}
      isCentered
    >
      <AlertDialogOverlay />

      <AlertDialogContent borderRadius="2xl">
        <AlertDialogHeader fontSize="lg" fontWeight="bold" className="text-slate-900 dark:text-slate-100">
          {title}
        </AlertDialogHeader>

        <AlertDialogBody className="text-slate-600 dark:text-slate-300 text-sm">
          {description}
        </AlertDialogBody>

        <AlertDialogFooter>
          <Button ref={cancelRef} onClick={onClose} variant="ghost">
            {cancelText}
          </Button>

          <Button
            colorScheme={isDanger ? "red" : "blue"}
            onClick={onConfirm}
            ml={3}
          >
            {confirmText}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default ConfirmDialog;
