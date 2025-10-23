import React from "react";
import { Box, Button, Card } from "@mui/material";

function Header() {
  return (
    <Card sx={{ padding: 2, borderRadius: "10px" }}>
      <Box sx={{ display: "flex", gap: 2 }}>
        <Box>
          <Button
            sx={{
              width: "50px",
              display: "flex",
              backgroundColor: "#016C36",
              color: "white",
              border: "1px solid #016C36",
              borderRadius: "18px",
              textTransform: "none",
              "&:first-letter": {
                textTransform: "uppercase",
              },
            }}
          >
            All
          </Button>
        </Box>
        <Box>
          <Button
            sx={{
              width: "85px",
              display: "flex",
              backgroundColor: "white",
              color: "#016C36",
              border: "1px solid #016C36",
              borderRadius: "18px",
              textTransform: "none",
              "&:first-letter": {
                textTransform: "uppercase",
              },
            }}
          >
            My Post
          </Button>
        </Box>
        <Box>
          <Button
            sx={{
              width: "85px",
              display: "flex",
              backgroundColor: "white",
              color: "#016C36",
              border: "1px solid #016C36",
              borderRadius: "18px",
              textTransform: "none",
              "&:first-letter": {
                textTransform: "uppercase",
              },
            }}
          >
            Mentions
          </Button>
        </Box>
      </Box>
    </Card>
  );
}

export default Header;
