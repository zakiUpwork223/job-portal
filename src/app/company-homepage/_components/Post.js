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

const Post = () => {
  return (
    <div>
      <Card
        sx={{
          height: "auto",
          width: "100%",
          bgcolor: "background.paper",
          borderRadius: "21px",
        }}
      >
        <ListItem
          alignItems="flex-start"
          sx={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              width: "100%",
            }}
          >
            <ListItemAvatar>
              <Avatar
                alt="Ryan"
                src="/companylogo.png"
                sx={{
                  width: "66.667px",
                  height: "66.667px",
                }}
              />
            </ListItemAvatar>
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
              placeholder="Start a Post"
              inputProps={{ style: { fontFamily: "monospace" } }}
            />
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              alignSelf: "flex-end",
              width: "100%",
            }}
          >
            <IconButton>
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
            </IconButton>
          </div>
        </ListItem>
      </Card>
    </div>
  );
};

export default Post;
