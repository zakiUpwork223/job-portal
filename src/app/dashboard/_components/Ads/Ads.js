"use client";
import * as React from "react";
import Card from "@mui/material/Card";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { CardMedia } from "@mui/material/";
export default function MediaCard() {
  const cardMediaStyle = {
    borderRadius: "20px", // Apply border radius to all sides
  };
  return (
    <Card>
      <Typography
        sx={{
          fontSize: "24px",
          fontWeight: "500px",
          diplay: "flex",
          pt: 3,
          alignItems: "center",
          pl: 3,
        }}
      >
        Ads Platform
        <Box
          sx={{
            fontSize: "16px",
            color: "#70848E",
            float: "right",
            position: "relative",
            marginRight: "20px",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element  */}
          <img src="ic.png" alt="Image" />
          Close
        </Box>
        <Box>
          <Box sx={{ borderRadius: "30px", mt: 3 }}>
            <CardMedia
              component="img"
              image="add.png"
              alt="ads image"
              style={cardMediaStyle}
            />
            <Box
              sx={{
                textAlign: "right",
                position: "relative",
                bottom: "60px",
                right: "46px",
              }}
            >
              <Typography
                component="span"
                sx={{
                  "& span": {
                    color: "#FFD600",
                    fontFamily: "Poppins",
                    fontSize: "21.333px",
                    fontStyle: "normal",
                    fontWeight: 600,
                    lineHeight: "normal",
                  },
                }}
              >
                <span>$99</span>
              </Typography>
              <Typography
                component="span"
                sx={{
                  "& span": {
                    color: "#CCC",
                    fontFamily: "Poppins",
                    fontSize: "16px",
                    fontStyle: "normal",
                    fontWeight: 300,
                    lineHeight: "normal",
                  },
                }}
              >
                <span>
                  <s> $150</s>{" "}
                </span>
              </Typography>
            </Box>
          </Box>
        </Box>
      </Typography>
    </Card>
  );
}
