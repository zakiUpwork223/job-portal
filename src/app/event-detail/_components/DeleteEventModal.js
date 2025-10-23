"use client";
import * as React from "react";
import { useState } from "react";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";
import { Typography, Box } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import Divider from "@mui/material/Divider";
import DeleteIcon from "@mui/icons-material/Delete";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { deleteEvent } from "../../../../lib/redux/slices/userSlice/userThunk";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  width: "32%",
  height: "auto",
  padding: "20px",
  borderRadius: "10px",
};

export default function DeleteEventModal({openModal,handleModalClose, eventId }) {
  const dispatch = useDispatch();
  const router = useRouter();

  const handleDeleteEvent = () => {
    try {
      dispatch(deleteEvent(eventId))
        .unwrap()
        .then(() => {
          toast.success("Event deleted successfully");
          handleModalClose();
          router.push("/events");
        })
        .catch(() => {
          toast.error("Failed delete event");
        });
    } catch (error) {
      console.log("error is", error);
    }
  };


  return (
    <div>
      <Modal
        open={openModal}
        onClose={handleModalClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Box
            sx={{
              position: "relative",
              float: "right",
              zIndex: "100",
              cursor: "pointer",
              color: "Green",
            }}
          >
            <CloseIcon
              onClick={() => handleModalClose()}
            />
          </Box>
          <Typography sx={{ fontSize: "18px", fontWeight: 600, mb: 2 }}>
            Delete event
          </Typography>
          <Divider />
          <Typography sx={{ mt: 4, mb: 4 }}>
            When you delete this event, all posts and conversations on the event
            page will be removed. The event will no longer be accessible to you
            and event attendees after deletion.Attendees will not be notified
            that the event is deleted.Deleting is a permanent and irreversible
            action. Learn more
          </Typography>
          <Divider />

          <Box sx={{ display: "flex", gap: 2, float: "right", mt: 5 }}>
            <Box>
              <Button
                sx={{
                  width: "100px",
                  height: "40px",
                  backgroundColor: "#white",
                  color: "#016C36",
                  border: "1px solid #016C36",
                  borderRadius: "12px",
                  textTransform: "none",
                  "&:first-letter": {
                    textTransform: "uppercase",
                  },
                }}
                onClick={handleModalClose}
              >
                Keep event
              </Button>
            </Box>
            <Box>
              <Button
                sx={{
                  width: "100px",
                  height: "40px",
                  backgroundColor: "#016C36",
                  color: "#FFFDFD",
                  borderRadius: "12px",
                  textTransform: "none",
                  "&:first-letter": {
                    textTransform: "uppercase",
                  },
                  "&:hover": {
                    backgroundColor: "#016C36",
                  },
                }}
                onClick={handleDeleteEvent}
              >
                Delete event
              </Button>
            </Box>
          </Box>
        </Box>
      </Modal>
    </div>
  );
}
