"use client";
import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import Avatar from "@mui/material/Avatar";
import CloseIcon from "@mui/icons-material/Close";
import { TextField, Input, IconButton } from "@mui/material";
import Image from "next/image";
import {
  createPost,
  updatePost,
} from "../../../../../lib/redux/slices/userSlice/userThunk";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import EmojiPicker from "emoji-picker-react";

const modal = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "950px",
  height: "auto",
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: "30px",
};

const PostModal = ({
  open,
  handleClose,
  profileData,
  postData,
  setGetData,
}) => {

  const dispatch = useDispatch();
  const myProfile = useSelector((state) => state.user.userProfile);
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const [update, setUpdate] = useState(false);

  useEffect(() => {
    if (open) {
      setText(postData?.title || "");
      setImage(postData?.image || null);
      setUpdate(!!postData);
    }
  }, [open, postData]);

  const handleTextChange = (e) => {
    setText(e.target.value);
  };
  const handleRemoveImage = () => {
    setImage(null);
  };

  const handleImageChange = (e) => {
    const selectedImage = e.target.files[0];
    setImage(selectedImage);
  };

  const handleSubmit = async () => {
    const formData = new FormData();
    if (text !== "") formData.append("text", text);
    if (image) formData.append("logo", image);
    formData.append("type", "user");

    if (!update) {
      dispatch(createPost(formData))
        .unwrap()
        .then(() => {
          toast.success("Post created successfully");
          setText("");
          setImage(null);
          setShowEmojis(false);
          setGetData();
          handleClose();
        })
        .catch(() => {
          toast.error("Failed to create Post");
        });
    } else {
      dispatch(updatePost({ id: postData.id, formData }))
        .unwrap()
        .then(() => {
          toast.success("Post updated successfully");
          setText("");
          setImage(null);
          setGetData();
          setShowEmojis(false);
          handleClose();
        })
        .catch(() => {
          toast.error("Failed to update Post");
          setShowEmojis(false);
        });
    }
  };

  const [showEmojis, setShowEmojis] = useState(false);
  const addEmoji = (e) => {
    let sym = e.unified.split("-");
    let codesArray = [];
    sym.forEach((el) => codesArray.push("0x" + el));
    let emoji = String.fromCodePoint(...codesArray);
    setText(text + emoji);
    console.log(sym, emoji);
  };

  return (
    <div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={modal}>
          <Box
            sx={{
              position: "relative",
              float: "right",
              pr: 2
            }}
            onClick={() => {
              setText("");
              setImage(null);
              setShowEmojis(false);
              handleClose();
            }}
          >
            <CloseIcon
              sx={{
                width: "38px",
                height: "38px",
                position: "absolute",
                cursor: "pointer",
              }}
            />
          </Box>

          <Box sx={{ display: "flex" }}>
            <Avatar
              sx={{ width: "78px", height: "78px", marginRight: "20px" }}
              src={profileData?.profilePic || myProfile?.avatar}
              alt="TDC"
            />
            <Typography
              sx={{ fontSize: "18px", fontWeight: "600", marginTop: "4px" }}
            >
              {profileData?.name || myProfile?.name}
            </Typography>
          </Box>
          <Box
            sx={{
              fontSize: "22px",
              fontFamily: "500",
              pl: 2,
              pt: 2,
              pb: 2,
            }}
          ></Box>
          <TextField
            placeholder="Enter your text here..."
            multiline
            fullWidth
            rows={4}
            onClick={() => {
              setShowEmojis(false);
            }}
            value={text}
            onChange={handleTextChange}
            sx={{
              backgroundColor: "white",
              "& .MuiOutlinedInput-notchedOutline": {
                border: "unset",
              },
            }}
          />

          {image && (
            <Box
              sx={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                marginTop: "10px",
                marginBottom: "15px",
              }}
            >
              <Box sx={{ marginRight: "10px" }}>
                <Image
                  src={
                    typeof image === "string"
                      ? image
                      : URL.createObjectURL(image)
                  }
                  width={900}
                  height={370}
                  alt="Selected"

                />
              </Box>
              <IconButton
                onClick={handleRemoveImage}
                color="error"
                sx={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                }}
              >
                <CloseIcon />
              </IconButton>
            </Box>

          )}

          <Box sx={{ display: "flex", gap: 2 }}>
            <form>
              <Box sx={{ display: "flex" }}>
                <Box style={{ position: 'relative' }}>
                  <Image
                    src="/emoji.png"
                    alt="img_upload"
                    width={30}
                    height={30}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setShowEmojis(!showEmojis)}
                  />
                  {showEmojis && (
                    <Box style={{ position: 'absolute', top: '40px', zIndex: 1 }}>
                      <EmojiPicker onEmojiClick={addEmoji} />
                    </Box>
                  )}
                </Box>
              </Box>
            </form>

            <form>
              {" "}
              <Box sx={{ display: "flex", cursor: "pointer" }}>
                <label htmlFor="image-upload">
                  <Image
                    src="/upload.png" alt="img_upload" width={28} height={28}
                  />
                  <input
                    id="image-upload"
                    type="file"
                    onClick={() => {
                      setShowEmojis(false);
                    }}
                    onChange={handleImageChange}
                    style={{ display: "none" }}
                  />
                </label>
              </Box>
            </form>
          </Box>

          <Button
            sx={{
              float: "right",
              backgroundColor: "darkgreen",
              borderRadius: "17px",
              width: "100px",
              height: "50px",
            }}
            variant="contained"
            onClick={handleSubmit}
          >
            <Typography sx={{ fontSize: "19px" }}>
              {" "}
              {update ? "Update Post" : "Post"}
            </Typography>
          </Button>
        </Box>
      </Modal >
    </div >
  );
};

export default PostModal;
