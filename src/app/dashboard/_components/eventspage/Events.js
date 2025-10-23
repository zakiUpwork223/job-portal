import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";

const Events = () => {
  return (
    <Card
      sx={{
        maxWidth: "1100px",
        display: "flex",
        height: "190px",
        borderRadius: 5,
        mt: "20px"
      }}
    >
      <CardMedia
        sx={{
          width: "290px",
          height: "110px",
          borderRadius: "14px",
          marginLeft: '20px',
          marginTop: '30px',
          mb: "42px"
        }}
        image="png/buis.png"
        title="green iguana"
      />
      <CardContent>
        <Typography
          variant="body1"
          color="text.primary"
          sx={{
            font: "poppins",
            fontWeight: "500",
            fontSize: "16.67px",
            lineHeight: "25.01px",
            color: "#48555B",
            mt: "7px"
          }}
        >
          Clubhouse for Business: Clubs / Houses / Events / Rooms / Social Audio
        </Typography>

        <Typography sx={{ font: "Poppins", fontWeight: "500", fontSize: "10.67px", lineHeight: "16.01px", color: "#48555B" }}>
          Thu, Oct 5, 6:30 PM PST</Typography>

        <Typography sx={{ font: "Poppins", fontWeight: "500", fontSize: "10.67px", lineHeight: "16.01px", color: "#48555B" }}>
          Online • By Arpit Apoorva</Typography>
        <Typography sx={{ font: "Poppins", fontWeight: "500", fontSize: "10.67px", lineHeight: "16.01px", color: "#48555B" }}>
          CLUBHOUSE is a great way to connect with like-minded people in your industry and create new
          partnerships. You can schedule conversations to discuss new projects, debate controversial topics,
          or just share some insights. You can even host online events with panels and speakers from all over the world.
        </Typography>
        <Typography sx={{ font: "Poppins", fontWeight: "500", fontSize: "10.67px", lineHeight: "16.01px", color: "#48555B" }}>1,794 attendees</Typography>
      </CardContent>
    </Card>
  );
}

export default Events;