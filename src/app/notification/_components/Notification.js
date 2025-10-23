"use client";
import React, { useState } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import { Avatar, Typography } from "@mui/material";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import Modal from "@mui/material/Modal";
import DeleteIcon from "@mui/icons-material/Delete";
import { useRouter } from "next/navigation";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 250,
  bgcolor: "background.paper",
  p: 2,
};

const Notification = ({ notificationsData }) => {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleUserProfile = (userId) => {
    router.push(`/view-profile?userId=${userId}`);
  };

  return (
    <>
      <Modal open={open} onClose={handleClose}>
        <Box sx={style}>
          <Box sx={{ display: "flex", gap: 1 }}>
            <Box sx={{ cursor: "pointer" }}>
              <DeleteIcon onClick={handleClose} sx={{ color: "#016C36" }} />
            </Box>
            <Box>
              <Typography sx={{ fontSize: "16px", fontWeight: 600 }}>
                Delete Notification
              </Typography>
            </Box>
          </Box>
        </Box>
      </Modal>

      {notificationsData?.length > 0 &&
        notificationsData.map((item) => (
          <Card
            key={item?.id}
            sx={{ padding: 4, borderRadius: "10px", marginBottom: 1 }}
          >
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Box
                sx={{ display: "flex", gap: 1, cursor: "pointer" }}
                onClick={() => handleUserProfile(item?.user?.id)}
              >
                <Box>
                  <Avatar
                    src={item?.user?.profile?.avatar}
                    alt={item?.user?.firstName}
                  />
                </Box>
                <Box sx={{ mt: 1 }}>
                  <Typography sx={{ fontSize: "16px", fontWeight: 600 }}>
                    {item?.user?.firstName} is attending your event
                  </Typography>
                </Box>
                {/* <Box sx={{ mt: 1 }}>
                  <Typography>
                    {item?.reposted ? "Reposted:" : "Posted:"}
                  </Typography>
                </Box>
                <Box sx={{ mt: 1 }}>
                  <Typography>{item?.message}</Typography>
                </Box> */}
              </Box>
              <Box>
                {/* <Box>
                  <Typography sx={{ fontSize: "14px", color: "#8E8E8E" }}>
                    20h
                  </Typography>
                </Box> */}
                {/* <Box onClick={handleOpen}>
                  <MoreHorizIcon sx={{ color: "#016B36", cursor: "pointer" }} />
                </Box> */}
              </Box>
            </Box>
          </Card>
        ))}
    </>
  );
};

export default Notification;
