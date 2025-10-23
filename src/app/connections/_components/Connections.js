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
import { useSelector } from "react-redux";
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

const ConnectionsList = ({ connectedUsers }) => {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const myProfile = useSelector((state) => state.user.userProfile);

  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleMessageUser = (receiverId) => {
    router.push(`/messages?senderId=${myProfile.id}&receiverId=${receiverId}`);
  };

  const handleUserProfileClicked = (userId) => {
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
                Remove Connection
              </Typography>
            </Box>
          </Box>
        </Box>
      </Modal>

      <Card sx={{ borderRadius: "10px" }}>
        <Box sx={{ padding: 2 }}>
          <Typography sx={{ fontSize: "20px", fontWeight: 600 }}>
            {connectedUsers?.length} Connections
          </Typography>
          {/* <Box sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}>
            <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
              <Box>
                <Typography sx={{ color: "#6F6F6F" }}>Sort by:</Typography>
              </Box>
              <Box sx={{ display: "flex", cursor: "pointer" }}>
                <Box onClick={handleMenuClick}>
                  <Typography sx={{ color: "#016C36", fontWeight: 600 }}>
                    Recently Added
                  </Typography>
                </Box>
                <Box>
                  <KeyboardArrowDownIcon sx={{ color: "#016C36" }} />
                </Box>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleMenuClose}
                >
                  <MenuItem onClick={handleMenuClose}>Recently Added</MenuItem>
                  <MenuItem onClick={handleMenuClose}>Name</MenuItem>
                </Menu>
              </Box>
            </Box>
            <Box>
              <TextField
                sx={{
                  mb: 1,
                  backgroundColor: "#F3F3F3",
                  borderRadius: "10px",
                  width: "80%",
                  height: "35px",
                  justifyContent: "center",
                  "& .MuiOutlinedInput-notchedOutline": {
                    border: "unset",
                  },
                }}
                placeholder="Search by name"
                variant="outlined"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchTwoToneIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>
          </Box> */}
        </Box>
        <Divider />
        {connectedUsers?.length > 0 &&
          connectedUsers?.map((item, index) => (
            <React.Fragment key={index}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: 2,
                }}
              >
                <Box
                  sx={{ display: "flex", gap: 2, cursor: "pointer" }}
                  onClick={() =>
                    handleUserProfileClicked(
                      myProfile.id === item?.requesterId
                        ? item?.recieverId
                        : item?.requesterId
                    )
                  }
                >
                  <Box>
                    <Avatar
                      src={
                        myProfile.id === item?.requesterId
                          ? item?.reciever?.profile?.avatar
                          : item?.requester?.profile?.avatar
                      }
                      alt={
                        myProfile.id === item?.requesterId
                          ? item?.reciever?.firstName
                          : item?.requester?.firstName
                      }
                      sx={{ width: "108px", height: "109px" }}
                    />
                  </Box>
                  <Box>
                    <Typography sx={{ fontSize: "16px", fontWeight: 600 }}>
                      {myProfile.id === item?.requesterId
                        ? item?.reciever?.firstName
                        : item?.requester?.firstName}
                    </Typography>
                    <Typography>
                      View{" "}
                      {myProfile.id === item?.requesterId
                        ? item?.reciever?.firstName
                        : item?.requester?.firstName}
                      {"'s "}
                      profile
                    </Typography>
                    <Typography>{item.connection}</Typography>
                    <Typography>
                      {myProfile.id === item?.requesterId
                        ? item?.reciever?.profile?.headTitle
                        : item?.requester?.profile?.headTitle}
                    </Typography>
                    {myProfile.id === item?.requesterId && (
                      <Typography>
                        {item?.reciever?.profile?.address?.city && (
                          <>
                            {item?.reciever?.profile?.address?.city}
                            {", "}
                          </>
                        )}
                        {item?.reciever?.profile?.address?.country}
                      </Typography>
                    )}

                    {myProfile.id !== item?.requesterId && (
                      <Typography>
                        {item?.requester?.profile?.address?.city && (
                          <>
                            {item?.requester?.profile?.address?.city}
                            {", "}
                          </>
                        )}
                        {item?.requester?.profile?.address?.country}
                      </Typography>
                    )}
                  </Box>
                </Box>
                <Box sx={{ display: "flex", gap: 2 }}>
                  <Box>
                    <Button
                      sx={{
                        color: "#016C36",
                        backgroundColor: "#FFFFFF",
                        width: "134px",
                        border: "1px solid #016C36",
                        borderRadius: "12px",
                        fontSize: "13px",
                        mt: 3,
                        textTransform: "none",
                        "&:first-letter": {
                          textTransform: "uppercase",
                        },
                      }}
                      onClick={() =>
                        handleMessageUser(
                          myProfile.id === item?.requesterId
                            ? item?.recieverId
                            : item?.requesterId
                        )
                      }
                    >
                      Message
                    </Button>
                  </Box>
                  {/* <Box onClick={handleOpen} sx={{ mt: 4, cursor: "pointer" }}>
                  <MoreHorizIcon sx={{ color: "#016C36" }} />
                </Box> */}
                </Box>
              </Box>
              {index !== connectedUsers.length - 1 && <Divider />}
            </React.Fragment>
          ))}
      </Card>
    </>
  );
};

export default ConnectionsList;
