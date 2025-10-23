"use client";
import React from "react";
import TopEvents from "../events/_components/TopEvents";
import SearchRightPanel from "../generic-search/_components/SearchRightPanel";
import SaveEventsDetail from "./_components/SaveEventsDetail";
import { Box, Grid } from "@mui/material";
import { withAuth } from "../../../lib/redux/withAuth";

function SavedEvents() {
  return (
    <div>
      <Box
        sx={{
          margin: "auto",
          width: "80%",
          marginTop: "80px",
        }}
      >
        <Grid width="100%" sx={{ display: "flex", gap: 1 }}>
          <Grid width="75%">
            <Box>
              <TopEvents />
              <br />
              <SaveEventsDetail />
            </Box>
          </Grid>
          <Grid width="25%">
            <Box>
              <SearchRightPanel />
            </Box>
          </Grid>
        </Grid>
      </Box>
    </div>
  );
}

export default withAuth(SavedEvents);
