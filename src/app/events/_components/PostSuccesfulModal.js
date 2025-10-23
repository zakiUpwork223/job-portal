"use client";
import * as React from "react";
import { useState } from "react";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";
import { Typography, Card, Box, Avatar } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import Divider from "@mui/material/Divider";
import Image from "next/image";
import GroupIcon from "@mui/icons-material/Group";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  width: "35%",
  height: "auto",
  padding: "20px",
  borderRadius: "10px",
};

export default function PostSuccesfulModal({ submit }) {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [shouldClose, setShouldClose] = useState(false);

  const handleSubmit = () => {
    submit();
  };

  return (
    <div>
      <Button
        sx={{
          width: "60px",
          mt: 20,
          display: "flex",
          float: "right",
          width: "120px",
          height: "50px",
          fontSize: "20px",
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
        type="submit"
        onClick={handleSubmit}
      >
        Post
      </Button>

      <Modal
        open={open}
        onClose={handleClose}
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
              onClick={() => (setShouldClose ? handleClose() : null)}
            />
          </Box>
          <Typography sx={{ fontSize: "18px", fontWeight: 500, mb: 2 }}>
            Post succesful
          </Typography>
          <Divider />
          <Box sx={{ textAlign: "center", mt: 7, mb: 4 }}>
            <Image
              alt="submit-icon"
              src="/submit_icon.png"
              width={98}
              height={98}
            />
            <Typography sx={{ mt: 3 }}>Post succesful. View Post</Typography>
          </Box>
          <Divider />
          <Box sx={{ display: "flex", gap: 2, mt: 3, mb: 3 }}>
            <Box sx={{ color: "#188D52", mt: 2 }}>
              <GroupIcon />
            </Box>
            <Box>
              <Typography sx={{ fontSize: "16px", fontWeight: 300 }}>
                Invite your connections to the event
              </Typography>
              <Typography
                sx={{
                  mt: 1,
                  color: "#777777",
                  fontSize: "12px",
                  fontWeight: 300,
                }}
              >
                Reach out to the right audience for better engagement
              </Typography>
            </Box>
          </Box>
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
              >
                Share
              </Button>
            </Box>
            <Box>
              <Button
                sx={{
                  width: "195px",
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
              >
                Compose message
              </Button>
            </Box>
          </Box>
        </Box>
      </Modal>
    </div>
  );
}
