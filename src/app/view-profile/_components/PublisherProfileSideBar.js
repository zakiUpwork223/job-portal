import * as React from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
const PublisherProfileSideBar = () => {
  return (
    <Card
      sx={{
        minWidth: "250px",
        width: "300px",
        maxWidth: "400px",
        height: "auto",
      }}
    >
      <CardContent>
        <Typography variant="h6" component="div">
          On this page
        </Typography>
        <Typography variant="body1" sx={{ margin: "15px 0" }}>
          Posts
        </Typography>
        <Typography variant="body1">People</Typography>
      </CardContent>
    </Card>
  );
};

export default PublisherProfileSideBar;
