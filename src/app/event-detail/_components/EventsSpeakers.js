"use client";
import React, { useState } from "react";
import { Typography, Card, Avatar, CardMedia } from "@mui/material";
import { Box } from "@mui/system";
import Image from "next/image";
import Button from "@mui/material/Button";
import { useRouter } from "next/navigation";

const EventsSpeakers = ({ eventData }) => {
  const router = useRouter();

  const handleUserProfile = (userId) => {
    router.push(`/view-profile?userId=${userId}`);
  };
  return (
    <div>
      <Card sx={{ padding: 2, borderRadius: "10px" }}>
        <Typography sx={{ fontSize: "20px", fontWeight: 600 }}>
          SPEAKERS
        </Typography>
        {eventData?.speakers?.length > 0 &&
          eventData?.speakers?.map((speaker) => (
            <Card
              key={speaker?.userId}
              sx={{
                marginBottom: "20px",
                width: "300px",
                border: "solid 0.4px",
                borderColor: "lightgreen",
                cursor: "pointer",
              }}
              onClick={() => {
                handleUserProfile(speaker?.speaker?.id);
              }}
            >
              <Box sx={{ borderRadius: "15px", padding: "10px" }}>
                <Box>
                  <Box sx={{ position: "relative" }}>
                    <CardMedia
                      image={
                        speaker?.speaker?.profile?.cover || "png/profile-dp.png"
                      }
                      sx={{ height: 125, position: "relative" }}
                    >
                      <Avatar
                        src={speaker?.speaker?.profile?.avatar}
                        alt={speaker?.speaker?.firstName}
                        sx={{
                          width: 100,
                          height: 100,
                          position: "absolute",
                          top: 2,
                          cursor: "pointer",
                        }}
                        width={170}
                        height={170}
                      />
                    </CardMedia>
                  </Box>

                  <Box>
                    <Typography
                      sx={{
                        fontSize: "13.37px",
                        fontWeight: "700",
                        color: "#202020",
                        mt: 2,
                      }}
                    >
                      {speaker?.speaker?.firstName}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "13.37px",
                        color: "#202020",
                        paddingTop: "10px",
                      }}
                    >
                      {speaker?.speaker?.profile.headTitle}
                    </Typography>
                  </Box>
                  {/* <Box sx={{ marginTop: "20px", marginBottom: "20px" }}>
                    <Button
                      sx={{
                        width: "100%",
                        height: "38px",
                        borderRadius: "7.13px",
                        border: "0.89px solid #016C36",
                        fontSize: "12.48px",
                        fontWeight: "600",
                        color: "#016C36",
                        margin: "auto",
                      }}
                    >
                      Connect
                    </Button>
                  </Box> */}
                </Box>
              </Box>
            </Card>
          ))}
      </Card>
    </div>
  );
};

export default EventsSpeakers;
