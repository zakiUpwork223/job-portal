import React from "react";
import { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  ListItem,
  List,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Divider,
  Button
} from "@mui/material";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import InputAdornment from "@mui/material/InputAdornment";
import SearchTwoToneIcon from "@mui/icons-material/SearchTwoTone";
import Chat from "../../dashboard/_components/Chat/Chat";

const data = [
  { id: 1, name: "Ammara Kaleem", avatarSrc: "Ellipse 3.png" },
  { id: 2, name: "Ansha Ateeq", avatarSrc: "Ellipse 4.png" },
  { id: 3, name: "Rafay Waqar", avatarSrc: "Ellipse 5.png" },
  // { id: 4, name: "Rafay Waqar", avatarSrc: "Ellipse 5 (1).png" },
  // { id: 5, name: "Mehwish Osmani", avatarSrc: "Frame 11.png" },
];

const SideChat = () => {
  const [searchText, setSearchText] = useState("");

  const handleSearchChange = (event) => {
    setSearchText(event.target.value);
  };


  return (
    <Box>
      <Accordion
        sx={{
          width: "200px",
          "&.Mui-expanded": {
            "& .MuiAccordionDetails-root": {
              transform: "translateY(0%)",
            },
          },
        }}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1a-content"
          id="panel1a-header"
          sx={{ width: '200px' }}
        >
          <Box sx={{ display: "flex", gap: 1 }}>
            <Box sx={{ mt: 1 }}>
              <Avatar alt="title" src="/NavAvatar.png" />
            </Box>
            <Box>
              <Typography sx={{ fontSize: "14px", fontWeight: 600, mt: 2 }}>
                Messages
              </Typography>
            </Box>
          </Box>
        </AccordionSummary>
        <AccordionDetails
          sx={{
            transform: "translateY(100%)",
            transition: "transform 0.3s ease-in-out",
          }}
        >
          <Box
            sx={{
              textAlign: "center",
              cursor: "pointer",
            }}
          >
            <TextField
              sx={{
                marginTop: "10px",
                mb: 1,
                backgroundColor: "#F3F3F3",
                borderRadius: "10px",
                width: "90%",
                height: "35px",
                justifyContent: "center",
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "unset",
                },
              }}
              value={searchText}
              onChange={handleSearchChange}
              placeholder="Search"
              variant="outlined"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchTwoToneIcon />
                  </InputAdornment>
                ),
              }}
            />
            <List>
            {data.map((item) => (
              <Box key={item.id} sx={{ justifyContent: "center" }}
              >
              <Chat />
                <ListItemAvatar 
                  sx={{
                    alignItems: "center",
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <Avatar alt={item.name} src={item.avatarSrc} />
                </ListItemAvatar>
                <ListItemText>
                  <Typography
                    variant="body2"
                    color="text.primary"
                    sx={{
                      fontSize: "14px",
                      fontWeight: "500",
                      textAlign: "center",
                    }}
                  >
                    {item.name}
                  </Typography>
                </ListItemText>
                <Divider sx={{ mb: 2, mt: 2 }} />
              </Box>
            ))}
          </List>
          
            <Chat />
          </Box>
        </AccordionDetails>
      </Accordion>
    </Box>

  );
};

export default SideChat;
