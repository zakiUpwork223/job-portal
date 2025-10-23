"use client";
import React from "react";
import { Avatar, Button, Divider, Typography } from "@mui/material";
import { Box } from "@mui/system";

const JobsListCard = ({ userProfile }) => {
  return (
    <>
      <Box
        sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}
      >
        <Box sx={{ display: "flex" }}>
          <Avatar
            sx={{
              width: 60,
              height: 60,
            }}
            src={userProfile?.company?.logo}
            alt=""
          />
          <Box sx={{ marginLeft: "10px" }}>
            <Typography sx={{ fontWeight: "600", fontSize: "20px" }}>
              {userProfile?.jobTitle}
            </Typography>
            <Typography sx={{ fontSize: "13px" }}>
              {userProfile?.company?.name}
            </Typography>
            <Typography sx={{ fontSize: "13px" }}>
              {userProfile.location}
            </Typography>
          </Box>
        </Box>
        <Button
          sx={{
            height: "40px",
            color: "green",
            fontWeight: "500",
            backgroundColor: "#E4F4EC",
            border: "0.5px solid",
            borderRadius: "10px",
            "&:hover": {
              backgroundColor: "green",
              color: "white",
            },
          }}
          variant="outlined"
        >
          Apply
        </Button>
      </Box>
      <Divider sx={{ marginTop: "10px" }} />
    </>
  );
};

export default JobsListCard;
