"use client";
import React, { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import styles from "./Resume.module.css";
import { Card, CardMedia, Divider } from "@mui/material";
import ReviewDetails from "./ReviewDetails";

const ResumeUpload = ({ openModal, closeModal }) => {
  const [viewDetailsModalOpen, setViewDetailsModalOpen] = useState(false);

  function handleNextModal() {
    closeModal();
    setViewDetailsModalOpen(true);
  }

  function handleCloseModal() {
    setViewDetailsModalOpen(false);
  }

  return (
    <div>
      <Modal
        open={openModal}
        onClose={closeModal}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <div className={styles.maindiv}>
          <Typography className={styles.heading}>
            Apply to TDC
            <Divider sx={{ pt: 1 }} />
          </Typography>
          <br />

          <Typography className={styles.textt}>Resume</Typography>
          <Typography className={styles.texti}>
            Be sure to include an updated resume
          </Typography>

          <div className={styles.oro}>
            <CardMedia
              className={styles.imagee}
              component="img"
              image="ic_sharp-cloud.svg"
              alt="Paella dish"
            />

            <Typography className={styles.uploadtext}>Upload resume</Typography>
            <Typography className={styles.uploadtext}>
              DOC, DOCX, PDF (2 MB)
            </Typography>
            <Box sx={{ pt: 5 }}>
              <Button
                className={styles.btnn}
                sx={{
                  backgroundColor: "#016C36",
                  borderRadius: "10px",
                  width: "270px",
                  height: "57px",
                }}
                variant="contained"
                href="#contained-buttons"
                onClick={handleNextModal}
              >
                <Typography className={styles.next} sx={{ fontSize: "18px" }}>
                  Select file to upload
                </Typography>
              </Button>
            </Box>

            <Typography className={styles.last}>
              Submitting this application won’t change your profile.
            </Typography>
          </div>
        </div>
      </Modal>
      <ReviewDetails openModal={viewDetailsModalOpen} closeModal={handleCloseModal} />
    </div>
  );
};

export default ResumeUpload;
