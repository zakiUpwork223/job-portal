import React from "react";
import { Card, Typography, Box } from "@mui/material";
import Image from "next/image";

function AdsEvents() {
  return (
    <div>
      <Card sx={{ padding: 1, borderRadius: "10px" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box>
            <Typography sx={{ fontSize: "20.59px" }}>Adds Platform</Typography>
          </Box>
          <Box>
            <Typography
              sx={{
                fontSize: "14px",
                color: "#016B36",
                fontWeight: 500,
                mt: "8px",
                cursor: "pointer",
              }}
            >
              Close
            </Typography>
          </Box>
        </Box>
        <Box sx={{ mt: 2, borderRadius: "20px", position: "relative" }}>
          <Box sx={{ textAlign: "center" }}>
            <Image
              src="/ads-events.png"
              alt="ads-image"
              width={350}
              height={200}
            />{" "}
          </Box>
          <Card
            sx={{
              position: "absolute",
              bottom: 16,
              left: 230,
              backgroundColor: "#000000B8",
              borderRadius: "12px",
            }}
          >
            <Box sx={{ display: "flex", gap: 1, padding: 2 }}>
              <Typography
                sx={{ color: "#FFD600", fontSize: "15px", fontWeight: 600 }}
              >
                $ 99
              </Typography>
              <Typography sx={{ color: "white", fontSize: "15px" }}>
                <s>$150</s>
              </Typography>
            </Box>
          </Card>
        </Box>
      </Card>
    </div>
  );
}

export default AdsEvents;
