"use client";
import * as React from "react";
import { useState } from "react";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";
import { Typography, Card, Box, Avatar, TextField } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import EditIcon from "@mui/icons-material/Edit";
import PostSuccesfulModal from "./PostSuccesfulModal";
import { useSelector } from "react-redux";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  width: "50%",
  height: "auto",
  padding: "20px",
  borderRadius: "10px",
};

export default function EventModal({ topic, setTopic, submit }) {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const myProfile = useSelector((state) => state.user.userProfile);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [shouldClose, setShouldClose] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div>
      <Button
        sx={{
          mt: 3,
          textTransform: "none",
          width: "120px",
          height: "50px",
          display: "flex",
          float: "right",
          backgroundColor: "#016C36",
          color: "#FFFDFD",
          fontSize: "20px",
          borderRadius: "12px",
          textTransform: "none",
          "&:first-letter": {
            textTransform: "uppercase",
          },
          "&:hover": {
            backgroundColor: "#016C36",
          },
        }}
        onClick={handleOpen}
      >
        Next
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
              margin: 1,
            }}
          >
            <CloseIcon
              onClick={() => (setShouldClose ? handleClose() : null)}
            />
          </Box>
          <Box sx={{ display: "flex", gap: 2 }}>
            <Avatar
              alt="avatar-img"
              src={myProfile.avatar}
              style={{
                width: "78px",
                height: "78px",
              }}
            />
            <Box sx={{ mt: 1 }}>
              <Typography sx={{ fontSize: "18px", fontWeight: 600 }}>
                {myProfile.name}
              </Typography>
              <Typography
                sx={{
                  fontSize: "16px",
                  fontWeight: 400,
                  color: "#5E6F78",
                  mt: "5px",
                }}
              >
                Post to Anyone
              </Typography>
            </Box>
          </Box>
          <TextField
            variant="outlined"
            sx={{
              mt: 1,
              width: "400px",
              border: "1px solid #016B36",
              backgroundColor: "white",
              borderRadius: "20px",
              "& .MuiOutlinedInput-notchedOutline": {
                border: "unset",
              },
            }}
            placeholder="What do you want to talk about?"
            value={topic}
            onChange={(event) => {
              setTopic("topic", event.target.value);
            }}
          />
          {/* <Typography sx={{ fontSize: "22px", mt: 5 }}>
            What do you want to talk about?
          </Typography> */}

          <Box
            sx={{
              border: "1px solid #016B36",
              borderRadius: "18px",
              padding: 2,
              mt: 4,
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Box>
                <Typography
                  sx={{ fontSize: "16px", fontWeight: 500, color: "#016C36" }}
                >
                  Fri, Sep 1, 2023, 4:00 PM - 5:00 PM (UTC + 05:00)
                </Typography>
              </Box>
              {/* <Box
                sx={{
                  cursor: "pointer",
                  backgroundColor: "#016C36",
                  borderRadius: "50%",
                  color: "white",
                  padding: "5px",
                }}
              >
                <EditIcon />
              </Box> */}
            </Box>
            <Typography sx={{ fontSize: "16px", fontWeight: 600 }}>
              TDC
            </Typography>
            <Typography sx={{ mt: 2, fontSize: "16px", fontWeight: 500 }}>
              Event by {myProfile.name}
            </Typography>
            <Typography sx={{ mt: 2, fontSize: "16px", fontWeight: 500 }}>
              Lahore, Punjab{" "}
            </Typography>
          </Box>
          <PostSuccesfulModal
            onOpen={isModalOpen}
            onClose={handleCloseModal}
            submit={submit}
          />
        </Box>
      </Modal>
    </div>
  );
}
