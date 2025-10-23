import React from "react";
import Followers from "../followers/_components/Followers";
import AdsEvents from "../event-detail/_components/AdsEvents";
import { Box } from "@mui/material";

function page() {
  return (
    <Box sx={{ width: "80%", margin: "auto" }}>
      <Box sx={{ display: "flex", gap: 1 }}>
        <Box>
          <Followers />
        </Box>
        <Box>
          <AdsEvents />
          <br />
          <AdsEvents />
        </Box>
      </Box>
    </Box>
  );
}

export default page;
