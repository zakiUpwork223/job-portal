"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Typography, Card } from "@mui/material";
import { Box } from "@mui/system";
import Image from "next/image";
import Button from "@mui/material/Button";

const UpcomingEvents = ({ eventsData }) => {
  const router = useRouter();

  const handleButtonClick = (index) => {
    router.push(`/event-detail?eventId=${eventsData[index].id}&allEvents=true`);
  };

  return (
    <Card sx={{ borderRadius: "10px" }}>
      <Box>
        <Typography
          sx={{
            fontSize: "16.28px",
            fontWeight: "600",
            color: "#202020",
            marginTop: "30px",
            marginBottom: "20px",
            paddingLeft: "20px",
          }}
        >
          Top Upcoming Events
        </Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          gap: 2,
          mt: 5,
          justifyContent: "center",
          flexWrap: "wrap",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {eventsData?.length > 0 &&
          eventsData.map((event, index) => (
            <Card
              key={event.id}
              sx={{
                width: "280px",
                borderRadius: "15px",
                padding: "10px",
                margin: "10px",
                border: "solid 0.4px",
                borderColor: "lightgreen",
              }}
            >
              <Image
                src={event.logo}
                alt={event.title}
                style={{ width: "100%" }}
                width={200}
                height={200}
              />
              <Box>
                <Typography
                  sx={{
                    fontSize: "13.37px",
                    fontWeight: "700",
                    color: "#202020",
                    marginTop: "10px",
                  }}
                >
                  {event.startDate},{event.startTime}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "13.37px",
                    fontWeight: "700",
                    color: "#202020",
                    paddingTop: "10px",
                  }}
                >
                  {event.title}
                </Typography>
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontSize: "11.37px",
                    fontWeight: "500",
                    paddingTop: "10px",
                  }}
                >
                  {event.User.firstName}
                  {", "}
                  {event?.attendes?.length} attendees
                  {/* {event.User.firstName},{event.attendees} attendees */}
                </Typography>
              </Box>
              <Box sx={{ marginTop: "20px", marginBottom: "20px" }}>
                <Button
                  sx={{
                    width: "241px",
                    height: "38px",
                    borderRadius: "7.13px",
                    border: "0.89px solid #016C36",
                    fontSize: "12.48px",
                    fontWeight: "600",
                    color: "#016C36",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    margin: "auto",
                  }}
                  onClick={() => handleButtonClick(index)}
                >
                  View
                </Button>
              </Box>
            </Card>
          ))}
      </Box>
    </Card>
  );
};

export default UpcomingEvents;
