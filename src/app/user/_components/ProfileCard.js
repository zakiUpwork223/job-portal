"use client";
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Divider,
  Grid,
  Tooltip,
  Typography,
} from "@mui/material";
import NextImage from "next/image";
import { useRef } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import emailPNG from "../../_assets/png/mail.png";
import phonePNG from "../../_assets/png/phone.png";
import editIcon from "../../_assets/png/edit.png";
import Avatar from "@mui/material/Avatar";
import styles from "../User.module.css";
import { uploadProfilePic } from "../../../../lib/redux/slices/userSlice/userThunk";

const ProfileCard = ({ profile, uploaded }) => {
  const {
    name,
    avatar,
    cover,
    designation,
    followers,
    following,
    phone,
    email,
  } = profile;
  const dispatch = useDispatch();
  const fileInputRef = useRef();
  const coverFileInputRef = useRef();
  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (file && (file.type === "image/jpeg" || file.type === "image/png")) {
      const formData = new FormData();

      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.src = window.URL.createObjectURL(file);
        img.onload = () => {
          if (img.width === img.height) {
            formData.append("avatar", file);
            dispatch(uploadProfilePic(formData))
              .unwrap()
              .then(() => {
                toast.success("Profile picture uploaded successfully");
                uploaded();
              })
              .catch(() => toast.error("Failed to upload profile picture"));
          } else {
            toast.error("Select square picture");
          }
        };
      };
      reader.readAsDataURL(file);
    } else {
      toast.error("Please select a JPEG or PNG image file.");
    }
  };

  const handleCoverFileChange = (event) => {
    const file = event.target.files[0];

    if (file && (file.type === "image/jpeg" || file.type === "image/png")) {
      const formData = new FormData();

      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.src = window.URL.createObjectURL(file);
        img.onload = () => {
          if (img.width > img.height) {
            formData.append("cover", file);
            dispatch(uploadProfilePic(formData))
              .unwrap()
              .then(() => {
                toast.success("Cover picture uploaded successfully");
                uploaded();
              })
              .catch(() => toast.error("Failed to upload cover picture"));
          } else {
            toast.error("Select Landscape picture");
          }
        };
      };
      reader.readAsDataURL(file);
    } else {
      toast.error("Please select a JPEG or PNG image file.");
    }
  };

  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  const handleCoverImageClick = () => {
    coverFileInputRef.current.click();
  };
  return (
    <Card
      style={{
        width: "339px",
        height: "auto",
        margin: "auto",
        borderRadius: 20,
      }}
      className={styles.ProfileContainer}
    >
      <CardContent>
        <CardMedia
          sx={{ height: 155, position: "relative" }}
          image={cover || "png/profile-dp.png"}
          title={""}
        >
          <div>
            <Tooltip title="Change Cover photo">
              <NextImage
                style={{
                  display: "flex",
                  position: "absolute",
                  cursor: "pointer",
                  right: 5,
                  top: 2,
                }}
                width={35}
                height={35}
                src={editIcon}
                alt="Edit Cover"
                onClick={handleCoverImageClick}
              />
              <input
                type="file"
                ref={coverFileInputRef}
                accept="image/jpeg, image/png"
                style={{ display: "none" }}
                onChange={handleCoverFileChange}
              />
            </Tooltip>
            <Tooltip title="Change profile photo">
              <Avatar
                src={avatar}
                alt="Profile Picture"
                sx={{
                  width: 150,
                  height: 150,
                  position: "absolute",
                  top: 2,
                  cursor: "pointer",
                }}
                onClick={handleImageClick}
                className={styles.avtar}
              />
            </Tooltip>
            <input
              type="file"
              ref={fileInputRef}
              accept="image/jpeg, image/png"
              style={{ display: "none" }}
              onChange={handleFileChange}
            />
          </div>
        </CardMedia>
        <Box
          sx={{
            marginTop: "20px",
            textAlign: "center",
          }}
        >
          <Typography
            variant="h5"
            component="div"
            sx={{
              textAlign: "center",
            }}
          >
            {name}
          </Typography>
          <Typography
            variant="subtitle1"
            color="textSecondary"
            sx={{
              textAlign: "center",
            }}
          >
            {/* Frontend Developer */}
            {designation}
          </Typography>
        </Box>
        <Box
          sx={{ display: "flex", justifyContent: "center", marginTop: "50px" }}
        >
          <Grid container direction="column" alignItems="center" spacing={2}>
            <Grid item>
              <Typography
                variant="p"
                sx={{ fontSize: "22px", fontWeight: "600" }}
              >
                567
                {/* {following} */}
              </Typography>
            </Grid>
            <Grid item>
              <Typography
                variant="p"
                sx={{ fontSize: "16px", fontWeight: "400" }}
              >
                Following
              </Typography>
            </Grid>
          </Grid>
          <Grid container direction="column" alignItems="center" spacing={2}>
            <Grid item>
              <Typography
                variant="p"
                sx={{ fontSize: "22px", fontWeight: "600" }}
              >
                8,334
                {/* {followers} */}
              </Typography>
            </Grid>
            <Grid item>
              <Typography
                variant="p"
                sx={{ fontSize: "16px", fontWeight: "400" }}
              >
                Followers
              </Typography>
            </Grid>
          </Grid>
        </Box>
        <Divider sx={{ marginTop: "50px", marginBottom: "30px" }} />
        <Grid item xs={12}>
          <Box
            sx={{
              marginLeft: "15px",
              marginTop: "10px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <NextImage src={phonePNG} alt="Phone" />
            <Typography variant="body1" sx={{ marginLeft: "45px" }}>
              {phone}
            </Typography>
          </Box>
          <Box
            sx={{
              marginLeft: "15px",
              marginTop: "30px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <NextImage src={emailPNG} alt="Email" />
            <Typography variant="body1" sx={{ marginLeft: "30px" }}>
              {email}
            </Typography>
          </Box>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default ProfileCard;
