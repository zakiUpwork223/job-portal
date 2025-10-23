"use client";
import React, { useState } from "react";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import { Divider } from "@mui/material";
import styles from "./ContactInfo.module.css";
import ResumeUpload from "./ResumeUpload";
import Input from "@/app/_components/inputs/Input";
import Button from "@/app/_components/button/Button";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 800,
  bgcolor: "background.paper",
  boxShadow: 24,
  borderRadius: 5,
};

const ContactInfo = ({ open, handleClose }) => {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  function handleNextModal() {
    handleClose();
    setResumeModalOpen(true);
  }

  function handleCloseModal() {
    setResumeModalOpen(false);
  }

  return (
    <div>
      <Modal
        className={styles.modal}
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} className={styles.modalBox}>
          <Typography
            sx={{ fontSize: "29px" }}
            className={styles.heading}
            variant=""
            component="h2"
          >
            Apply to TDC
            <Divider sx={{ pt: 2 }} />
          </Typography>
          <Box>
            <Typography
              className={styles.cinfo}
              sx={{ fontSize: "24px", pb: 2 }}
            >
              Contact info
            </Typography>

            <Box className={styles.inputBox}>
              <Input
                label="First Name"
                type="text"
                placeholder="First name"
                margin="10px 0 0"
                borderRadius="20px"
                border="var(--border-lite-4)"
              />
            </Box>
            <Box className={styles.inputBox}>
              <Input
                label="Last Name"
                type="text"
                placeholder="Last name"
                margin="10px 0 0"
                borderRadius="20px"
                border="var(--border-lite-4)"
              />
            </Box>
            <Box className={styles.inputBox}>
              <Input
                label="Phone country code"
                type="number"
                placeholder="Pakistan ( +92)"
                margin="10px 0 0"
                borderRadius="20px"
                border="var(--border-lite-4)"
              />
            </Box>
            <Box className={styles.inputBox}>
              <Input
                label="Mobile Phone number"
                type="number"
                placeholder="3335224264"
                margin="10px 0 0"
                borderRadius="20px"
                border="var(--border-lite-4)"
              />
            </Box>
            <Box className={styles.inputBox}>
              <Input
                label="Email address"
                type="email"
                placeholder="email"
                margin="10px 0 0"
                borderRadius="20px"
                border="var(--border-lite-4)"
              />
            </Box>
          </Box>
          <Box className={styles.button}>
            <Button
              text="Next"
              width="140px"
              backgroundColor="var(--bg-green-1)"
              color="var(--text-primary-1)"
              onClick={handleNextModal}
            />
          </Box>
        </Box>
      </Modal>
      <ResumeUpload openModal={resumeModalOpen} closeModal={handleCloseModal} />
    </div>
  );
};

export default ContactInfo;
