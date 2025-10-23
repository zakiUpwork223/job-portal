import React from "react";
import { Card, CardContent, Typography } from "@mui/material";

const SearchLeftPanel = () => {
  const handleScrollButtonClick = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <Card>
      <CardContent>
        <Typography sx={{ color: "grey" }}>On this page</Typography>
        <Typography
          sx={{
            cursor: "pointer",
            marginTop: "8px",
            "&:hover": {
              backgroundColor: "#D3D3D3",
            },
          }}
          onClick={() => {
            handleScrollButtonClick("people");
          }}
        >
          People
        </Typography>
        <Typography
          sx={{
            cursor: "pointer",
            marginTop: "8px",
            "&:hover": {
              backgroundColor: "#D3D3D3",
            },
          }}
          onClick={() => {
            handleScrollButtonClick("jobs");
          }}
        >
          Jobs
        </Typography>
        <Typography
          sx={{
            cursor: "pointer",
            marginTop: "8px",
            "&:hover": {
              backgroundColor: "#D3D3D3",
            },
          }}
          onClick={() => {
            handleScrollButtonClick("companies");
          }}
        >
          Companies
        </Typography>
      </CardContent>
    </Card>
  );
};

export default SearchLeftPanel;
