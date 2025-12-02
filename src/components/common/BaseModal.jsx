import React from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
  useColorModeValue,
} from "@chakra-ui/react";

const BaseModal = ({ isOpen, onClose, title, children, footer }) => {
  const bg = useColorModeValue("white", "gray.800");
  const color = useColorModeValue("gray.800", "gray.100");
  const overlayBg = useColorModeValue("rgba(0,0,0,0.32)", "rgba(0,0,0,0.6)");

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg" isCentered>
      <ModalOverlay bg={overlayBg} />
      <ModalContent borderRadius="2xl" bg={bg} color={color}>
        {title && <ModalHeader>{title}</ModalHeader>}
        <ModalCloseButton />
        <ModalBody pb={4}>{children}</ModalBody>
        {footer && <ModalFooter>{footer}</ModalFooter>}
      </ModalContent>
    </Modal>
  );
};

export default BaseModal;
