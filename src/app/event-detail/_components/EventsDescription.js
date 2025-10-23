import { Typography, Card } from "@mui/material";
import React from "react";

const EventsDescription = ({ eventData }) => {
  return (
    <div>
      <Card sx={{ borderRadius: "10px", padding: 2 }}>
        <Typography sx={{ fontSize: "20.05px", fontWeight: 600 }}>
          EVENT DETAILS
        </Typography>
        <Typography sx={{ mt: 2 }}>{eventData?.description}</Typography>
      </Card>
    </div>
  );
};

export default EventsDescription;
