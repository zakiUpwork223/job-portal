"use client";
import React, { useEffect } from "react";
import { Avatar, Card, CardContent, Typography } from "@mui/material";
import Typed from "typed.js";
import Image from "next/image";
import adLogo from "../../_assets/png/ad.png";
import tdcLogo from "../../_assets/png/tdc-logo.jpeg";

const SearchRightPanel = () => {
  const handleTDC = () => {
    window.open("https://thedevcorporate.com/", "_blank");
  };

  useEffect(() => {
    const typed = new Typed(".multiple-text", {
      strings: ["Faster.", "Easier.", "Cheaper."],
      typeSpeed: 100,
      backSpeed: 100,
      delaySpeed: 100,
      loop: true,
      showCursor: false,
    });
    return () => {
      typed.destroy();
    };
  }, []);
  return (
    <Card>
      <CardContent
        sx={{ display: "flex", cursor: "pointer" }}
        onClick={handleTDC}
      >
        <Image
          style={{ width: "70px", height: "70px", borderRadius: "50%" }}
          src={tdcLogo}
          alt="TDC"
        />
        <Typography
          gutterBottom
          sx={{
            fontSize: "23px",
            fontWeight: 500,
            color: "#ffb700",
            marginLeft: "10px",
            "& span": {
              color: "rgb(43, 89, 255)",
            },
          }}
        >
          Hiring Global Tech Teams Made <span className="multiple-text"></span>
        </Typography>{" "}
        <Image
          style={{ width: "20px", height: "20px", marginLeft: "15px" }}
          src={adLogo}
          alt="TDC"
        />
      </CardContent>
    </Card>
  );
};

export default SearchRightPanel;
