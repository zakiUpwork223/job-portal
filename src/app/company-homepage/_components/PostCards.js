"use client";
import * as React from "react";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import { Badge } from "@mui/material";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Divider from "@mui/material/Divider";
import ListItemText from "@mui/material/ListItemText";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
import ChatRoundedIcon from "@mui/icons-material/ChatRounded";
import ScreenShareIcon from "@mui/icons-material/ScreenShare";
import { Box } from "@mui/material";
import { useState } from "react";

const posts = [
  {
    id: 1,
    image: "independence.png",
    title: "Today I’m just started learning how to use a skateboard and it's really fun",
    content:
      "Hey Pakistan and the unstoppable force at TDC! As your CEO, my heart swells with pride today for all the efforts you are putting in to take this company to new heights of success and bring a positive name to the",
    likes: 124,
  },
  {
    id: 2,
    image: "labourday.png",
    title: "Today I’m just started learning how to use a skateboard and it's really fun",
    content:
      "Hey Pakistan and the unstoppable force at TDC! As your CEO, my heart swells with pride today for all the efforts you are putting in to take this company to new heights of success and bring a positive name to the",
    likes: 124,
  },
];

export default function PostCards() {

 const [expanded, setExpanded] = useState(false);

  const toggleReadMore = () => {
    setExpanded(!expanded);
  };

  const renderedPosts = posts.map((post) => (
    <Card
      key={post.id}
      sx={{
        display: "flex",
        width: "100%",
        minheight: "300px",
        mt : "20px",
        borderRadius: "21px",
        boxShadow:
          "0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14), 0px 1px 3px 0px rgba(0,0,0,0.12)",
      }}
    >
      <CardMedia
        component="img"
        height="270px"
        sx={{
          width: "38%",
          borderRadius: "37.33333206176758px",
          m: 2,
        }}
        image={post.image}
      />

      <CardContent>
        <Typography
          variant="h6"
          color="text"
          sx={{
            fontSize: "27px",
            fontWeight: "400",
            lineHeight: "40px",
            letterSpacing: "0em",
            textAlign: "left",
          }}
        >
          {post.title}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            fontSize: { xs: "12px", md: "15px", lg: "18px" },
            fontWeight: "400",
            lineHeight: "30px",
            width: { xs: "350px", sm: "100%", md: "430px", lg: "100%" },
            textAlign: "start",
            cursor: "pointer",
            overflow: "hidden",
            textOverflow: expanded ? "initial" : "ellipsis",
            display: expanded ? "block" : "-webkit-box",
            WebkitLineClamp: expanded ? "initial" : 4,
            WebkitBoxOrient: "vertical",
            minHeight: expanded ? "auto" : "80px",
          }}
        >
          {post.content}
          {!expanded && (
          <span onClick={toggleReadMore}>...Read More</span>
        )}

        </Typography>
        <Box sx={{ display: "flex", justifyContent: "space-around", pt: 3 }}>
          <ListItem alignItems="flex-start">
          </ListItem>
          <Box sx={{ display: "flex", gap: 1 }}>
            <ThumbUpAltIcon/>
            <Typography>
            {post.likes}likes
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  ));

  
  return <div>{renderedPosts}</div>;
}
