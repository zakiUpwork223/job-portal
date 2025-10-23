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
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import emailPNG from "../../_assets/png/mail.png";
import Avatar from "@mui/material/Avatar";
import { useDispatch } from "react-redux";
import { updateCompany } from "../../../../lib/redux/slices/userSlice/userThunk";
import editIcon from "../../_assets/png/edit.png";

const CompanyProfileCard = ({ companyData, uploaded }) => {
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
            formData.append("logo", file);
            formData.append("name", companyData.name);
            formData.append("email", companyData.email);
            formData.append("website", companyData.website);
            formData.append("industry", companyData.industry);
            formData.append("organizationSize", companyData.organizationSize);
            formData.append("organizationType", companyData.organizationType);
            formData.append("tagLine", companyData.tagLine);
            dispatch(updateCompany({ id: companyData.id, formData: formData }))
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
            formData.append("name", companyData.name);
            formData.append("email", companyData.email);
            formData.append("website", companyData.website);
            formData.append("industry", companyData.industry);
            formData.append("organizationSize", companyData.organizationSize);
            formData.append("organizationType", companyData.organizationType);
            formData.append("tagLine", companyData.tagLine);
            dispatch(updateCompany({ id: companyData.id, formData: formData }))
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
    >
      <CardContent>
        <CardMedia
          sx={{ height: 155, position: "relative" }}
          image={companyData.cover || "png/profile-dp.png"}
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
                src={companyData.logo}
                alt="Profile Picture"
                sx={{
                  width: 150,
                  height: 150,
                  position: "absolute",
                  top: 2,
                  cursor: "pointer",
                }}
                onClick={handleImageClick}
                // className={styles.avtar}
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
            {companyData?.name}
          </Typography>
          <Typography
            variant="subtitle1"
            color="textSecondary"
            sx={{
              textAlign: "center",
            }}
          >
            {companyData?.industry}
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
                {companyData?.followers?.length}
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
              marginTop: "30px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <NextImage src={emailPNG} alt="Email" />
            <Typography variant="body1" sx={{ marginLeft: "20px" }}>
              {companyData?.email}
            </Typography>
          </Box>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default CompanyProfileCard;
