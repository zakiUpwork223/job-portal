"use client";
import { Typography, Card, Box, Button } from "@mui/material";
import React from "react";
import CreateEvents from "./CreateEvents";
import { useState } from "react";
import { usePathname } from "next/navigation";

const TopEvents = ({ reloadPage }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const pathname = usePathname();
  const isSaveEvent = pathname === "/save-events";

  return (
    <div>
      <Card sx={{ borderRadius: "10px" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box>
            <Typography
              sx={{ fontSize: "32px", fontWeight: 500, padding: "30px" }}
            >
              {isSaveEvent ? "Events" : "Upcoming Events"}
            </Typography>
          </Box>
          <Box>
            <CreateEvents
              onOpen={isModalOpen}
              onClose={handleCloseModal}
              reloadPage={reloadPage}
            />
          </Box>
        </Box>
      </Card>
    </div>
  );
};

export default TopEvents;
