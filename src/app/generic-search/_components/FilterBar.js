"use client";
import React, { useState } from "react";
import { Button, Box } from "@mui/material";

const FilterBar = () => {
  const [activeButton, setActiveButton] = useState(null);

  const handleButtonClick = (buttonName) => {
    setActiveButton(activeButton === buttonName ? null : buttonName);
  };

  return (
    <Box sx={{ padding: 2, width: "70%", margin: "auto", display: "flex", gap: 2 }}>
      <Button
        sx={{
          width: "100px",
          height: "40px",
          backgroundColor: activeButton === 'People' ? '#016C36' : 'white',
          color: activeButton === 'People' ? 'white' : '#016C36',
          border: "2px solid #016C36",
          borderRadius: "50px",
          textTransform: 'none',
          '&:first-letter': {
            textTransform: 'uppercase'
          },
          '&:hover': {
            backgroundColor: activeButton === 'People' ? '#016C36' : 'white',
            color: activeButton === 'People' ? 'white' : '#016C36',
          },
          '&:hover': {
            backgroundColor: '#016C36',
            color: "white"
          },
        }}
        onClick={() => handleButtonClick('People')}
      >
        People
      </Button>
      <Button
        sx={{
          width: "100px",
          height: "40px",
          backgroundColor: activeButton === 'Jobs' ? '#016C36' : 'white',
          color: activeButton === 'Jobs' ? 'white' : '#016C36',
          border: "2px solid #016C36",
          borderRadius: "50px",
          textTransform: 'none',
          '&:first-letter': {
            textTransform: 'uppercase'
          },
          '&:hover': {
            backgroundColor: activeButton === 'Jobs' ? '#016C36' : 'white',
            color: activeButton === 'Jobs' ? 'white' : '#016C36',
          },
          '&:hover': {
            backgroundColor: '#016C36',
            color: "white"
          },
        }}
        onClick={() => handleButtonClick('Jobs')}
      >
        Jobs
      </Button>
      <Button
        sx={{
          width: "100px",
          height: "40px",
          backgroundColor: activeButton === 'Companies' ? '#016C36' : 'white',
          color: activeButton === 'Companies' ? 'white' : '#016C36',
          border: "2px solid #016C36",
          borderRadius: "50px",
          textTransform: 'none',
          '&:first-letter': {
            textTransform: 'uppercase'
          },
          '&:hover': {
            backgroundColor: activeButton === 'Companies' ? '#016C36' : 'white',
            color: activeButton === 'Companies' ? 'white' : '#016C36',
          },
          '&:hover': {
            backgroundColor: '#016C36',
            color: "white"
          },
        }}
        onClick={() => handleButtonClick('Companies')}
      >
        Companies
      </Button>
      <Button
        sx={{
          width: "100px",
          height: "40px",
          backgroundColor: activeButton === 'Events' ? '#016C36' : 'white',
          color: activeButton === 'Events' ? 'white' : '#016C36',
          border: "2px solid #016C36",
          borderRadius: "50px",
          textTransform: 'none',
          '&:first-letter': {
            textTransform: 'uppercase'
          },
          '&:hover': {
            backgroundColor: activeButton === 'Events' ? '#016C36' : 'white',
            color: activeButton === 'Events' ? 'white' : '#016C36',
          },
          '&:hover': {
            backgroundColor: '#016C36',
            color: "white"
          },
        }}
        onClick={() => handleButtonClick('Events')}
      >
        Events
      </Button>
    </Box>
  );
};

export default FilterBar;
