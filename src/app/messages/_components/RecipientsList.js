"use client";
import React from "react";
import { useState } from "react";
import { Box, Card, Typography, TextField, List } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import InputAdornment from "@mui/material/InputAdornment";
import Recipient from "./Recipient";

const RecipientsList = ({ roomsList, joinRoom, setReceiverId }) => {
  const [searchText, setSearchText] = useState("");

  const handleSearchChange = (event) => {
    setSearchText(event.target.value);
  };

  return (
    <Card sx={{ padding: 2 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Box>
            <Typography sx={{ fontSize: "23px", fontWeight: 600 }}>
              Messages
            </Typography>
          </Box>
          {/* <Box>
            {" "}
            <Box sx={{ fontSize: "16px", fontWeight: 600, mt: "8px" }}>
              ({data.length})
            </Box>
          </Box> */}
        </Box>
        {/* <Box>
          <AddIcon
            sx={{
              color: "white",
              borderRadius: "50%",
              backgroundColor: "#016C36",
              fontSize: "32px",
              padding: "5px",
              cursor: "pointer",
            }}
          />
        </Box> */}
      </Box>
      {/* <Box
        sx={{
          textAlign: "center",
          cursor: "pointer",
        }}
      >
        <TextField
          sx={{
            marginTop: "30px",
            backgroundColor: "#F3F3F3",
            borderRadius: "10px",
            width: "100%",
            height: "45px",
            justifyContent: "center",
            "& .MuiOutlinedInput-notchedOutline": {
              border: "unset",
            },
          }}
          value={searchText}
          onChange={handleSearchChange}
          placeholder="Search messages"
          variant="outlined"
          InputProps={{
            startAdornment: <InputAdornment position="start"></InputAdornment>,
          }}
        />
      </Box> */}
      <List sx={{ mt: 1 }}>
        {roomsList?.length > 0 &&
          roomsList.map((item) => (
            <Recipient
              key={item.id}
              recipient={item}
              joinRoom={joinRoom}
              setReceiverId={setReceiverId}
            />
          ))}
      </List>
    </Card>
  );
};

export default RecipientsList;
