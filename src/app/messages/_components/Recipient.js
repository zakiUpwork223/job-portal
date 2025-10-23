"use client";
import React from "react";
import {
  Box,
  Typography,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Divider,
} from "@mui/material";
import { useSelector } from "react-redux";
import { width } from "@mui/system";

const Recipient = ({ recipient, joinRoom, setReceiverId }) => {
  const myProfile = useSelector((state) => state.user.userProfile);

  const amRoomCreater = recipient.roomCreaterId === myProfile.id;

  let recipientObj;
  if (amRoomCreater) {
    recipientObj = {
      id: recipient?.roomAccepter?.id,
      avatar: recipient?.roomAccepter?.profile?.avatar,
      name: recipient?.roomAccepter?.firstName,
    };
  } else {
    recipientObj = {
      id: recipient?.roomCreater?.id,
      avatar: recipient?.roomCreater?.profile?.avatar,
      name: recipient?.roomCreater?.firstName,
    };
  }

  const handleRecipientClick = () => {
    joinRoom(myProfile.id, recipientObj.id);
    setReceiverId(recipientObj.id);
  };

  return (
    <>
      <ListItem sx={{ cursor: "pointer" }} onClick={handleRecipientClick}>
        <ListItemAvatar>
          <Avatar src={recipientObj.avatar} alt={recipientObj.name} />
        </ListItemAvatar>
        <ListItemText
          primary={
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Box>
                <Typography
                  variant="body2"
                  color="text.primary"
                  sx={{ fontSize: "16px", fontWeight: "700" }}
                >
                  {recipientObj.name}
                </Typography>
              </Box>
              <Box>
                <Typography
                  variant="body2"
                  color="text.primary"
                  sx={{
                    fontSize: "16px",
                    fontWeight: "700",
                    color: "#00000066",
                  }}
                >
                  {recipient?.messages[0]?.time}
                </Typography>
              </Box>
            </Box>
          }
          secondary={
            <Typography
              component="span"
              variant="body2"
              color="text.primary"
              sx={{ fontSize: "13px", color: "#00000066" }}
            >
              {recipient?.messages[0]?.message}
            </Typography>
          }
        />
      </ListItem>

      <Divider sx={{ width: "100%", marginTop: "10px" }} />
    </>
  );
};

export default Recipient;
