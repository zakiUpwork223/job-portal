"use client";

import React, { useState, useEffect } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
import ChatRoundedIcon from "@mui/icons-material/ChatRounded";
import { Box } from "@mui/material";
import PostModal from "../Modals/PostModal";
import ViewPost from "../Modals/ViewPost";
import Image from "next/image";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import IconButton from "@mui/material/IconButton";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import {
  deletePost,
  likePost,
} from "../../../../../lib/redux/slices/userSlice/userThunk";
import { useDispatch, useSelector } from "react-redux";

export default function RecipeReviewCard({ postItem, setGetData }) {
  const dispatch = useDispatch();

  const myProfile = useSelector((state) => state.user.userProfile);

  const [anchorEl, setAnchorEl] = useState(null);
  const [viewModal, setViewModal] = useState(false);

  const handleModal = () => {
    setViewModal(true);
  };

  const handleCloseModal = () => {
    setViewModal(false);
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleDelete = async () => {
    try {
      await dispatch(deletePost(postItem?.id));
      setGetData();
    } catch (err) {}
    handleClose();
  };

  const haveLikedPost = (array, targetId) => {
    for (let i = 0; i < array.length; i++) {
      if (array[i]?.User?.id === targetId) {
        return true;
      }
    }
    return false;
  };

  const handleLikeButton = async () => {
    const likedPost = haveLikedPost(postItem?.likes, myProfile?.id);
    const data = {
      userId: myProfile?.id,
      type: "user",
      postId: postItem?.id,
      like: !likedPost,
    };
    await dispatch(likePost(data));
    setGetData();
  };

  const handleEdit = () => {
    handleModal();
    handleClose();
  };

  const imageUrl = postItem?.image;
  const regex = /res\.cloudinary\.com\/[\w-]+\/image\/upload\/(\d+)x(\d+)\//;
  const match = imageUrl?.match(regex);
  const width = match ? parseInt(match[1], 10) : 1;
  const height = match ? parseInt(match[2], 10) : 1;
  const aspectRatio = width / height;

  return (
    <div>
      <Card
        sx={{
          display: "flex",
          maxWidth: "1021px",
          width: "100%",
          borderRadius: "21px",
          marginTop: "14px",
          boxShadow:
            "0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14), 0px 1px 3px 0px rgba(0,0,0,0.12)",
          "@media (max-width: 1500px)": {
            maxWidth: "790px",
          },
        }}
      >
        <CardContent sx={{ width: "100%" }}>
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Box sx={{ display: "flex" }}>
              <Avatar
                src={postItem?.User?.profile.avatar}
                alt="Remy Sharp"
                sx={{ width: "56px", height: "56px" }}
              />
              <Box sx={{ marginLeft: "10px", marginTop: "5px" }}>
                <Typography
                  sx={{ fontSize: "20px" }}
                  color="text.primary"
                  textTransform={"bold"}
                >
                  {postItem?.User?.firstName}
                </Typography>
                {/* <Typography sx={{ fontSize: "13px" }} color="text.primary">
                  12 minutes ago
                </Typography> */}
              </Box>
            </Box>
            <div>
              <IconButton
                aria-label="more"
                aria-controls="dropdown-menu"
                aria-haspopup="true"
                onClick={handleClick}
              >
                <MoreVertIcon />
              </IconButton>
              <Menu
                id="dropdown-menu"
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
              >
                <MenuItem onClick={handleEdit}>Edit</MenuItem>
                <MenuItem onClick={handleDelete}>Delete</MenuItem>
              </Menu>
            </div>
          </Box>
          <Box sx={{ float: "right" }}></Box>
          <Typography
            variant="h6"
            color="text"
            sx={{
              fontSize: "20px",
              fontWeight: "400",
              lineHeight: "40px",
              letterSpacing: "0em",
              textAlign: "left",
              marginTop: "20px",
            }}
          >
            {postItem?.title}
          </Typography>
          {postItem?.image && (
            <Box
              sx={{
                position: "relative",
                width: "100%",
                paddingTop: `${(1 / aspectRatio) * 100}%`,
                marginTop: "15px",
              }}
            >
              <Image
                src={postItem?.image}
                alt="Your Image Alt Text"
                layout="fill"
                objectFit="cover"
              />
            </Box>
          )}
          <Box
            sx={{
              display: "flex",
              marginTop: "25px",
            }}
          >
            <ThumbUpAltIcon
              sx={{
                color: "blue,",
                width: "30px",
                height: "30px",
                marginRight: "10px",
                cursor: "pointer",
              }}
              onClick={handleLikeButton}
            />
            <Typography sx={{ marginTop: "3px" }}>
              {postItem?.likes?.length} Like(s)
            </Typography>
            {/* <ChatRoundedIcon
                sx={{ 
                  color: "blue",
                  width: "16px",
                  height: "16px",
                  marginRight: "10px",
                }}
              />
              <p>3comments</p> */}
          </Box>
        </CardContent>
      </Card>
      {/* <ViewPost handleOpen={viewModal} handleClose={handleCloseModal} /> */}

      <PostModal
        open={viewModal}
        handleClose={handleCloseModal}
        postData={postItem}
        setGetData={setGetData}
      />
    </div>
  );
}
