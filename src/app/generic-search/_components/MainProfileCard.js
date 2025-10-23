"use client";
import React from "react";
import { Avatar, Button, Typography } from "@mui/material";
import { Box } from "@mui/system";

const MainProfileCard = ({ userProfile }) => {
  return (
    <>
      <Box
        sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}
      >
        <Box sx={{ display: "flex" }}>
          <Avatar
            sx={{
              width: 100,
              height: 100,
            }}
            src={userProfile.pic}
            alt=""
          />
          <Box sx={{ marginLeft: "10px", marginTop: "4px" }}>
            <Typography sx={{ fontWeight: "600", fontSize: "26px" }}>
              {userProfile?.name}
            </Typography>
            <Typography sx={{ fontSize: "15px" }}>
              {userProfile?.headTitle}
            </Typography>
            <Typography sx={{ fontSize: "15px" }}>
              {userProfile?.location}
            </Typography>
            <Typography sx={{ fontSize: "15px", marginTop: "10px" }}>
              {userProfile?.experience}
            </Typography>
            <Box sx={{ display: "flex", marginTop: "40px" }}>
              <Button
                sx={{
                  height: "40px",
                  width: "120px",
                  color: "white",
                  fontWeight: "500",
                  borderRadius: "10px",
                  backgroundColor: "green",
                  "&:hover": {
                    backgroundColor: "#E4F4EC",
                    color: "green",
                  },
                }}
                variant="contained"
              >
                Connect
              </Button>
              <Button
                sx={{
                  height: "40px",
                  width: "120px",
                  color: "green",
                  fontWeight: "500",
                  fontSize: "11px",
                  marginLeft: "30px",
                  backgroundColor: "#E4F4EC",
                  borderColor: "green",
                  borderRadius: "10px",
                  "&:hover": {
                    backgroundColor: "green",
                    color: "white",
                  },
                }}
                variant="outlined"
              >
                View Profile
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default MainProfileCard;
