"use client";

import React from "react";
import style from "./ViewPost.module.css";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import CloseIcon from "@mui/icons-material/Close";
import Post from "@/app/_assets/dashboard/png/post-image.png";
import Profile from "@/app/_assets/dashboard/svg/user-profile-icon.svg";
import Image from "next/image";
import Like from "@/app/_assets/dashboard/svg/like-post.svg";
import CommentIcon from "@/app/_assets/dashboard/svg/comment-icon.svg";
import Repost from "@/app/_assets/dashboard/svg/repost-icon.svg";
import Share from "@/app/_assets/dashboard/svg/share-post.svg";
import Emoji from "@/app/_assets/dashboard/svg/emoji.svg";
import Gallery from "@/app/_assets/dashboard/svg/gallery.svg";
import Option from "@/app/_assets/dashboard/svg/more-options.svg";
import Input from "@/app/_components/inputs/Input";



const ViewPost = ({ handleOpen, handleClose }) => {

  const Comment = () => {
    return (
      <Box sx={{ display: "flex", marginBottom: "20px" }}>
        <Image
          alt=""
          src={Profile}
          className={style.commentImage}
        />
        <Box sx={{ width: "100%" }}>
          <Box sx={{ borderRadius: '7px', position: "relative", padding: "10px 0 10px 20px", background: "#F2F2F2", width: "100%" }}>
            <Typography sx={{ fontWeight: 500, marginBottom: "10px" }} className={style.commentName}>Emery Ambrose</Typography>
            <Typography sx={{ color: "#282828" }}>Good to meet you</Typography>
            <Box sx={{ position: "absolute", top: "8px", right: "8px", display: "flex", alignItems: "center" }}>
              <Typography sx={{ fontSize: "15px", marginRight: "10px" }}>1h</Typography>
              <Image
                alt=""
                src={Option}
              />
            </Box>
          </Box>
          <Box sx={{ display: "flex", marginTop: "10px" }}>
            <Typography sx={{ marginLeft: "20px" }}>Like</Typography>
            <Typography sx={{ marginLeft: "30px" }}>Reply</Typography>
          </Box>
        </Box>
      </Box>
    )
  };

  const modal = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    Width: 1400,
    Height: 800,
    bgcolor: "background.paper",
    boxShadow: 24,
    border: "none",
    p: 4,
    borderRadius: "31px",
    display: "flex",
  };

  return (
    <div>
      <Modal
        open={handleOpen}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={modal} className={style.modalWrap}>
          <Image
            alt=""
            src={Post}
            className={style.postImage}
          />
          <Box sx={{ position: "relative", color: "#5E6F78" }} className={style.scroll}>
            <Box
              sx={{
                position: "absolute",
                top: 0,
                right: 20,
                width: "20px"
              }}
              onClick={() => {
                handleClose()
              }}
            >
              <CloseIcon
                sx={{
                  width: "38px",
                  height: "38px",
                  position: "absolute",
                  zIndex: "-1",
                }}
              />
            </Box>
            <Box className={style.profileWraper}>
              <Image
                alt=""
                className={style.userProfile}
                src={Profile}
              />
              <div>
                <Typography sx={{ fontSize: "18px", fontWeight: "700", color: "#48555B", marginBottom: "10px" }} className={style.name}>Paul Walker</Typography>
                <Typography sx={{ fontSize: "16px" }}>Post to Anyone</Typography>
              </div>
            </Box>
            <Typography className={style.postText}>
              Unlock the World of AI Terminology! 🌐🤖Learn what algorithms, big data,
              computer vision, and Dall-E mean! 🧠📊👁️‍🗨️🖌️ Stay informed and join the AI conversation
              as we simplify the language of artificial intelligence for you all! 🚀🤝#AITerminology
              #TechInsights #ArtificialIntelligence
            </Typography>
            <Typography sx={{ float: "right", fontSize: "20px" }} className={style.comments}>11 comments</Typography>
            <Box className={style.features}>
              <div className={style.featureBox}>
                <Image
                  src={Like}
                  alt=""
                  className={style.icon}
                />
                <Typography>Like</Typography>
              </div>
              <div className={style.featureBox}>
                <Image
                  src={CommentIcon}
                  alt=""
                  className={style.icon}
                />
                <Typography>Comment</Typography>
              </div>
              <div className={style.featureBox}>
                <Image
                  src={Repost}
                  alt=""
                  className={style.icon}
                />
                <Typography>Repost</Typography>
              </div>
              <div className={style.featureBox}>
                <Image
                  src={Share}
                  alt=""
                  className={style.icon}
                />
                <Typography>Share</Typography>
              </div>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Image
                src={Profile}
                alt=""
                className={style.commentProfile}
              />
              <div className={style.writeComment}>
                <Input
                  placeholder="Add a comment..."
                  border="none"
                  padding="0"
                  width="130%"
                  margin="0 0 0 0 "
                />
                <Box sx={{ marginLeft: "auto", display: "flex", alignItems: "center" }}>
                  <Image
                    src={Emoji}
                    alt=""
                    className={style.cmticon}
                  />
                  <Image
                    src={Gallery}
                    alt=""
                    className={style.cmticon}
                  />
                </Box >
              </div>
            </Box>
            <Typography sx={{ fontSize2: "20px", fontWeight: "500", marginBottom: "25px" }}>Most relevant</Typography>
            <Comment />
            <Comment />
            <Comment />
          </Box>
        </Box>
      </Modal>
    </div >
  );
};

export default ViewPost;
