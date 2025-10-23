"use client";
import React from "react";
import { Typography, Box, Card } from "@mui/material";
import GroupIcon from "@mui/icons-material/Group";
import Image from "next/image";
import { useRouter } from "next/navigation";

function Sidepage() {
  const router = useRouter();

  const ConnectionshandleChange = () => {
    router.push("/connections");
  };

  const FollowershandleChange = () => {
    router.push("/followers");
  };

  const Eventshandlechange = () => {
    router.push("/save-events");
  };

  return (
    <Card sx={{ padding: 3, height: "100vh", borderRadius: "10px" }}>
      <Typography sx={{ color: "#909090", fontSize: "12px" }}>
        On this page
      </Typography>
      <Box
        onClick={ConnectionshandleChange}
        sx={{ display: "flex", mt: 2, gap: "10px", cursor: "pointer" }}
      >
        <Box>
          <GroupIcon sx={{ color: "#016B36" }} />
        </Box>
        <Box>
          <Typography>Connections</Typography>
        </Box>
      </Box>

      <Box
        onClick={FollowershandleChange}
        sx={{ display: "flex", mt: 2, gap: "10px", cursor: "pointer" }}
      >
        <Box>
          <Image
            alt="connection-icon"
            src="/connect.png"
            width={20}
            height={20}
          />{" "}
        </Box>
        <Box>
          <Typography>Following & followers</Typography>
        </Box>
      </Box>

      <Box
        onClick={Eventshandlechange}
        sx={{ display: "flex", mt: 2, gap: "10px", cursor: "pointer" }}
      >
        <Box>
          <Image alt="event-icon" src="/Vector.png" width={18} height={18} />
        </Box>
        <Box>
          <Typography>Events</Typography>
        </Box>
      </Box>
    </Card>
  );
}

export default Sidepage;
