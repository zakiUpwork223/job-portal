"use client";
import React, { useState } from "react";
import {
  Card,
  CardContent,
  Grid,
  Paper,
  Typography,
  Avatar,
  Box,
} from "@mui/material";
import Image from "next/image";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import facebook from "../../_assets/png/fb.png";
import linkedin from "../../_assets/png/linkedin.png";
import youtube from "../../_assets/png/youtube.png";
import dribbble from "../../_assets/png/dribbble.png";
import { makeStyles } from "@mui/styles";
import styles from "../User.module.css";

const items = [
  {
    imageUrl: facebook,
    text: "/davidheree.porto",
  },
  {
    imageUrl: dribbble,
    text: "/david.drib",
  },
  {
    imageUrl: linkedin,
    text: "/davidheree222",
  },
  {
    imageUrl: youtube,
    text: "/davidhereechan",
  },
];
const useStyles = makeStyles((theme) => ({
  container: {
    position: "relative",
  },
  menuButton: {
    marginLeft: "250px",
  },
}));

const PortfolioCard = () => {
  const classes = useStyles();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Card
      style={{
        width: "339px",
        height: "395px",
        margin: "auto",
        marginTop: 20,
        borderRadius: 20,
      }}
      className={styles.ProtfolioContainer}
    >
      <CardContent>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>

          <Typography
            variant="h5"
            component="div"
            sx={{
              marginLeft: "20px",
              fontSize: "20px",
              fontWeight: "500",
            }}
          >
            Portfolios
          </Typography>
          <IconButton
            sx={{ marginLeft: "170px" }}
            aria-label="vertical ellipsis menu"
            aria-controls="menu"
            aria-haspopup="true"
            onClick={handleClick}
          >
            <MoreVertIcon />
          </IconButton>
          <Menu
            id="menu"
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
          >
            <MenuItem onClick={handleClose}>Option 1</MenuItem>
            <MenuItem onClick={handleClose}>Option 2</MenuItem>
            <MenuItem onClick={handleClose}>Option 3</MenuItem>
          </Menu>
        </Box>

        <Grid container spacing={2} sx={{ marginTop: "5px" }}>
          {items.map((item, index) => (
            <Grid item xs={12} key={index}>
              <Box
                sx={{
                  marginLeft: "15px",
                  marginTop: "10px",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Image src={item.imageUrl} alt={`Item ${index + 1}`} />
                <Typography variant="body1" sx={{ marginLeft: 2 }}>
                  {item.text}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card >
  );
};

export default PortfolioCard;
