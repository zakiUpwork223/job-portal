"use client";
import React, { useState } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import {
  Divider,
  Avatar,
  Button,
  TextField,
  Typography,
  MenuItem,
} from "@mui/material";
import InputAdornment from "@mui/material/InputAdornment";
import SearchTwoToneIcon from "@mui/icons-material/SearchTwoTone";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import Modal from "@mui/material/Modal";
import DeleteIcon from "@mui/icons-material/Delete";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import Menu from "@mui/material/Menu";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 700,
  maxHeight: 500,
  bgcolor: "background.paper",
  border: "2px solid white",
  boxShadow: 24,
  p: 4,
  borderRadius: "10px",
  overflow: "auto",
};

const Attendees = ({ open, handleClose, attendees }) => {
  const router = useRouter();
  const myProfile = useSelector((state) => state.user.userProfile);

  const handleUserProfileClicked = (userId) => {
    if (myProfile.id === userId) router.push("/view-profile");
    else router.push(`/view-profile?userId=${userId}`);
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>
        <Typography id="modal-modal-title" variant="h6" component="h2">
          Attendees
        </Typography>
        <Divider />
        {attendees?.map((item, key) => (
          <Box
            sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}
            key={key}
          >
            <Box
              sx={{ display: "flex", gap: 2, cursor: "pointer" }}
              onClick={() => handleUserProfileClicked(item?.attende?.id)}
            >
              <Box>
                <Avatar
                  src={item?.attende?.profile?.avatar}
                  alt={item?.attende?.firstName}
                  sx={{ width: "50px", height: "50px" }}
                />
              </Box>
              <Box>
                <Typography sx={{ fontSize: "16px", fontWeight: 600 }}>
                  {item?.attende?.firstName}
                </Typography>
                <Typography> {item?.attende?.profile?.headTitle}</Typography>
              </Box>
            </Box>
            <Box sx={{ display: "flex", gap: 2 }} />
          </Box>
        ))}
      </Box>
    </Modal>
  );
};

export default Attendees;
