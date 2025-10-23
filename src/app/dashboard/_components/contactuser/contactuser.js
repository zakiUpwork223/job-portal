import React from "react";

import { Grid, Card, ListItem, ListItemAvatar, ListItemText, Avatar, Typography, Button, Box } from "@mui/material";
import TelegramIcon from '@mui/icons-material/Telegram';
import logo from "@/app/_assets/dashboard/svg/experience.svg";
import Image from "next/image";
import { width } from "@mui/system";

export default function ContactUser() {
  return (

    <Grid sx={{
      maxWidth: '1400px',
      width: '100%',
      backgroundColor: "var(--bg-primary)",
      borderRadius: "13px",
      paddingBottom: "30px"

    }}>
      <ListItem alignItems="flex-start">
        <ListItemAvatar sx={{ pt: 2, pl: 1 }}>
          <Avatar alt="Remy Sharp" src="Ellipse 2.svg" sx={{ width: { xs: "100px", md: "122px" }, height: { xs: "100px", md: "122px" } }} />
        </ListItemAvatar>
        <ListItemText sx={{ pl: { xs: 2, md: 5 } }}>
          <Typography variant="h6" sx={{
            lineHeight: 2,
            pt: 2,
            color: "#000",

            fontSize: { xs: "16px", md: "20.76px" },
            fontStyle: "normal",
            fontWeight: "600",
            lineHeight: "normal"
          }}>Emery Ambrose</Typography>
          <Typography sx={{ color: "#000", fontSize: { xs: "11px", md: "14.758px" }, fontWeight: 400 }}>
            Graphic Designer At TDC
          </Typography>
          <Typography variant="body1" sx={{
            lineHeight: 2, color: "#000",

            fontSize: { xs: "11px", md: "14.758px" },
            fontStyle: "normal",
            fontWeight: 400
          }}>
            Pakistan
          </Typography>
          <Box sx={{
            fontSize: { xs: "11px", md: "14.758px" }, lineHeight: 2, color: "#016C36",

            fontStyle: "normal",
            fontWeight: 600
          }}>
            Contact info
          </Box>
          <Typography variant="body1" sx={{
            lineHeight: 2, display: "flex", color: "#000",

            fontSize: { xs: "10px", md: "11.76px" },
            fontStyle: "normal", fontWeight: 400, pt: 2
          }}>
            <Image alt="Remy Sharp" src={logo} style={{ width: "30px" }} />
            <Box sx={{ pl: 2, color: "#000", fontSize: "11.76px" }}>
              Experience Senior Designer The Dev Cooperative Full-time
            </Box>
          </Typography>
          <Box sx={{ display: "flex", gap: "15px", pt: 4 }}>
            <Button
              sx={{
                width: { xs: "100px", md: "128px" },
                height: { xs: "27px", md: "38px" }, padding: "10px 0",
                backgroundColor: "#016C36", borderRadius: "5px", color: "white", gap: "6px",
                border: "2px #016C36", fontSize: { xs: "8px", md: "12px" },
                pt: { xs: "12px" }
              }}
            >
              <TelegramIcon sx={{ fontSize: { xs: "13px", md: "16px" } }} /> Message
            </Button>

            <Button
              sx={{
                width: { xs: "100px", md: "123px" },
                height: { xs: "27px", md: "38px" },
                color: "#016C36", border: "2px solid #016C36",
                borderRadius: "5px", padding: "10px 0px",
                fontSize: { xs: "10px", md: "12px" }, textTransform: "none",
                fontWeight: 400, lineHeight: 1
              }}
            >
              View full profile
            </Button>

          </Box>
        </ListItemText>
      </ListItem>
    </Grid>

  );
};
