"use client";
import React, { useState } from "react";
import Avatar from "@mui/material/Avatar";
import Grid from "@mui/material/Grid";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";

export default function ImageAvatars() {
  const avatarStyle = {
    width: "95px",
    borderRadius: "20px",
    margin: "5px",
  };

  const [images, setImages] = useState([
    "png/profile-1.png",
    "png/profile-2.png",
    "png/profile-3.png",
    "png/profile-4.png",
    "png/profile-5.png",
    "png/profile-6.png",
    "png/profile-7.png",
    "png/profile-8.png",
  ]);

  const [hoveredIndex, setHoveredIndex] = useState(null);

  const handleSeeAllClick = () => {
    const additionalImages = [
      "png/profile-5.png",
      "png/profile-6.png",
      "png/profile-7.png",
      "png/profile-8.png",
      // Add more image URLs here
    ];

    setImages([...images, ...additionalImages]);
  };

  const cardContainerStyle = {
    backgroundColor: "#ffffff", // Light sky blue background color
    borderRadius: "20px", // Border radius for the card container
    padding: "20px", // Add padding to the container
  };

  const imageStyle = {
    width: "90.67px",
    height: "90.67px",
    borderRadius: "133.33px",
    margin: "5px",
    transition: "transform 2.4s", // Add a smooth transition effect
  };

  const imageHoverStyle = {
    transform: "scale(1.1)", // Increase the image size on hover
  };

  return (
    <div style={{ position: "relative" }}>
      <MoreHorizIcon
        sx={{
          position: "absolute",
          top: 28,
          right: 0,
        }}
      />

      <style>
        {`
    @media (max-width: 1777px) {
      .MuiGrid-root.MuiGrid-container.css-1lym95h-MuiGrid-root .MuiAvatar-root.MuiAvatar-circular.css-1wlk0hk-MuiAvatar-root {
        width: 55px !important;
        height: 55px !important;
      }

      .css-is9th7-MuiTypography-root{
        font-size: 22px;
      }
    }

    @media (max-width: 1300px) {
      .css-66vp4g-MuiPaper-root-MuiCard-root {
        max-width: 680px;
    }   
}
  `}
      </style>

      <div style={cardContainerStyle}>
        <h1
          style={{
            fontFamily: "Poppins",
            fontSize: "24px",
            fontWeight: 500,
            lineHeight: "36px",
            letterSpacing: "0em",
            textAlign: "left",
            paddingLeft: "20px",
          }}
        >
          Active Friends
        </h1>
        <Grid container spacing={0} justifyContent="center">
          {images.map((imageUrl, index) => (
            <Grid
              item
              xs={3}
              key={index}
              style={{ display: "flex", justifyContent: "center" }}
            >
              <Avatar
                alt={`Profile ${index + 1}`}
                src={imageUrl}
                style={{
                  ...avatarStyle,
                  ...(hoveredIndex === index ? imageHoverStyle : {}),
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              />
            </Grid>
          ))}
        </Grid>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "18vh",
          }}
        >
          <button
            onClick={handleSeeAllClick}
            style={{
              backgroundColor: "#Ffffff",
              fontFamily: "Poppins",
              fontSize: "19px",
              fontWeight: 200,
              lineHeight: "28px",
              letterSpacing: "0em",
              textAlign: "left",
              color: "#6F838F",
              padding: "10px 20px",
              border: "2px #F0FFFF",
              borderRadius: "20px",
              cursor: "pointer",
            }}
          >
            See All+
          </button>
        </div>
      </div>
    </div>
  );
}
