"use client";
import React from "react";
import { Avatar, Button, Divider, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";

const CompanyProfilesCard = ({ companyProfile }) => {
  console.log("Comapny is ", companyProfile);
  const router = useRouter();
  const myProfile = useSelector((state) => state.user.userProfile);

  const handleMessageCompany = () => {
    router.push(
      `/messages?senderId=${myProfile?.id}&companyId=${companyProfile?.id}`
    );
  };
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
            src={companyProfile?.logo}
            alt=""
          />
          <Box sx={{ marginLeft: "10px" }}>
            <Typography sx={{ fontWeight: "600", fontSize: "20px" }}>
              {companyProfile?.name}
            </Typography>
            <Typography sx={{ fontSize: "13px" }}>
              {companyProfile?.website}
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
          onClick={handleMessageCompany}
        >
          Message
          {/* +Follow */}
        </Button>
      </Box>
      <Divider sx={{ marginTop: "10px" }} />
    </>
  );
};

export default CompanyProfilesCard;
