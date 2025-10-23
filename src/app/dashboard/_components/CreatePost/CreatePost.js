"use client";
import React, { useState } from "react";
import Card from "@mui/material/Card";
import ListItem from "@mui/material/ListItem";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Avatar from "@mui/material/Avatar";
import InputBase from "@mui/material/InputBase";
import IconButton from "@mui/material/IconButton";
import ImageIcon from "@mui/icons-material/Image";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import TagFacesRoundedIcon from "@mui/icons-material/TagFacesRounded";
import AttachFileRoundedIcon from "@mui/icons-material/AttachFileRounded";
import PostModal from "../Modals/PostModal";

const CreatePost = ({ profileData, setGetData }) => {
  const [open, setOpen] = useState(false);
  const handleModalOpen = () => setOpen(true);
  const handleModalClose = () => setOpen(false);

  return (
    <div>
      <Card
        sx={{
          height: "auto", // Adjusted to make the card's height adapt to content
          width: "100%",
          maxWidth: "1021px",
          bgcolor: "background.paper",
          borderRadius: "21px",
          marginTop: "14px",
        }}
        onClick={handleModalOpen}
      >
        <ListItem
          alignItems="flex-start"
          sx={{
            display: "flex",
            flexDirection: "column", // Arrange elements vertically
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              width: "100%", // Ensure full width
            }}
          >
            <Avatar
              alt="SPPC"
              src={profileData?.profilePic}
              sx={{
                width: "75px",
                height: "75px",
              }}
            />
            <InputBase
              sx={{
                flex: 1,
                color: "grey",
                fontSize: "16px",
                paddingTop: "6px",
                paddingBottom: "6px",
                paddingRight: "10px",
                paddingLeft: "10px",
              }}
              placeholder={`Write your story today ${profileData?.name}... `}
              inputProps={{ style: { fontFamily: "monospace" } }}
            />
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              alignSelf: "flex-end",
              width: "100%",
              height: "50px",
            }}
          >
            {/* <IconButton>
              <ImageIcon style={{ color: "lightgrey" }} />
            </IconButton>
            <IconButton>
              <TagFacesRoundedIcon style={{ color: "lightgrey" }} />
            </IconButton>
            <IconButton>
              <PersonRoundedIcon style={{ color: "lightgrey" }} />
            </IconButton>
            <IconButton>
              <AttachFileRoundedIcon style={{ color: "lightgrey" }} />
            </IconButton> */}
          </div>
        </ListItem>
      </Card>
      <PostModal
        handleClose={handleModalClose}
        open={open}
        profileData={profileData}
        setGetData={setGetData}
      />
    </div>
  );
};

export default CreatePost;
