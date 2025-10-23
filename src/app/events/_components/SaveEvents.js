"use client";
import React from "react";
import { Typography, Card, Box, Avatar } from "@mui/material";
import { useRouter } from "next/navigation";

const SaveEvents = ({ eventsData }) => {
  const router = useRouter();

  const handleButtonClick = () => {
    router.push("/save-events");
  };

  const handleEventClick = (index) => {
    router.push(`/event-detail?eventId=${eventsData[index].id}&myEvent=true`);
  };

  return (
    <div>
      <Card sx={{ borderRadius: "10px" }}>
        <Box sx={{ display: "flex", gap: 2, margin: 2 }}>
          <Box>
            <Typography
              sx={{ color: "#202020", fontSize: "20px", fontWeight: 500 }}
            >
              Your events
            </Typography>
          </Box>
          <Box>
            <Typography
              sx={{
                color: "#016C36",
                fontSize: "20px",
                fontWeight: 500,
                cursor: "pointer",
              }}
              onClick={handleButtonClick}
            >
              Show all
            </Typography>
          </Box>
        </Box>
        <Box sx={{ display: "flex", gap: 3, ml: 2, mb: 2 }}>
          {eventsData?.length > 0 &&
            eventsData?.map((event, index) => (
              <Box
                key={event.id}
                sx={{ display: "flex", gap: 1, cursor: "pointer" }}
                onClick={() => handleEventClick(index)}
              >
                <Box>
                  <Avatar alt="company-logo" src={event.logo} />
                </Box>
                <Box>
                  <Typography sx={{ fontSize: "14px" }}>
                    {event.startDate}, {event.startTime}
                  </Typography>
                  <Typography sx={{ fontSize: "14px" }}>
                    {event.title}
                  </Typography>
                </Box>
              </Box>
            ))}
        </Box>
      </Card>
    </div>
  );
};

export default SaveEvents;
