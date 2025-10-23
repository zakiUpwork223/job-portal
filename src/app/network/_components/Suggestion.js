import React from "react";
import { Typography, Card, Button } from "@mui/material";
import Avatar from "@mui/material/Avatar";
import CardContent from "@mui/material/CardContent";
import ListItemAvatar from "@mui/material/ListItemAvatar";

function Suggestion() {
  const cardData = [
    {
      name: "Aida Alibakhsh",
      role: "Graphic Designer / Visual Artist / digital painter",
      connections: 20,
      status: "Pending",
      avatarSrc: "/Ellipse 1536.png",
    },
    {
      name: "Omid razavi",
      role: "Graphic Designer / Visual Artist / digital painter",
      connections: 20,
      status: "Connect",
      avatarSrc: "/Ellipse 1536 (1).png",
    },
    {
      name: "Danish Ali",
      role: "Graphic Designer / Visual Artist / digital painter",
      connections: 20,
      status: "Connect",
      avatarSrc: "/Ellipse 1536 (2).png",
    },
    {
      name: "Fatima Qureshi",
      role: "Graphic Designer / Visual Artist / digital painter",
      connections: 20,
      status: "Connect",
      avatarSrc: "/Ellipse 1536 (3).png",
    },
    {
      name: "Aida Alibakhsh",
      role: "Graphic Designer / Visual Artist / digital painter",
      connections: 20,
      status: "Connect",
      avatarSrc: "/Ellipse 1536.png",
    },
    {
      name: "Omid razavi",
      role: "Graphic Designer / Visual Artist / digital painter",
      connections: 20,
      status: "Connect",
      avatarSrc: "/Ellipse 1536 (1).png",
    },
    {
      name: "Danish Ali",
      role: "Graphic Designer / Visual Artist / digital painter",
      connections: 20,
      status: "Connect",
      avatarSrc: "/Ellipse 1536 (2).png",
    },
    {
      name: "Fatima Qureshi",
      role: "Graphic Designer / Visual Artist / digital painter",
      connections: 20,
      status: "Connect",
      avatarSrc: "/Ellipse 1536 (3).png",
    },
  ];

  return (
    <Card sx={{ borderRadius: "10px" }}>
      <Typography sx={{ fontSize: "19px", fontWeight: 600, margin: 2 }}>
        Creatives you may know
      </Typography>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          gap: "5px",
          textAlign: "center",
        }}
      >
        {cardData.map((item, index) => (
          <Card
            key={index}
            sx={{
              width: "calc((100% - 90px) / 4)",
              margin: "auto",
              padding: 1,
              marginBottom: "20px",
              borderRadius: "10px",
            }}
          >
            <ListItemAvatar
              sx={{
                alignItems: "center",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Avatar
                alt={item.name}
                src={item.avatarSrc}
                sx={{ width: "105px", height: "105px" }}
              />
            </ListItemAvatar>
            <CardContent>
              <Typography sx={{ fontSize: "16px", fontWeight: 600 }}>
                {item.name}
              </Typography>
              <Typography sx={{ mt: 2 }}>{item.role}</Typography>
              <Typography>{item.connections} mutual connections</Typography>
              <Button
                sx={{
                  color: "#016C36",
                  mt: 2,
                  backgroundColor: "#FFFFFF",
                  width: "160px",
                  border: "1px solid #016C36",
                  borderRadius: "12px",
                  fontSize: "13px",
                  mt: 3,
                  textTransform: "none",
                  "&:first-letter": {
                    textTransform: "uppercase",
                  },
                }}
              >
                {item.status}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </Card>
  );
}

export default Suggestion;
