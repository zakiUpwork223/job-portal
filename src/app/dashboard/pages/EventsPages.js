import React from "react";

import "../styles/EventsPage.css";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Image from "next/image";
import Boxx from "@/app/_assets/svg/box-icon.svg";
import List from "@/app/_assets/svg/list-icon.svg";
import { Box, Container } from "@mui/system";
import ImgMediaCard from '../_components/Ads/Ads';
import AlignItemsList from "../_components/features/AlignItemsList";
import ImageAvatars from "../_components/ActiveFriends/ActiveFriends";
import Chat from "../_components/Chat/Chat";
import Events from "../_components/eventspage/Events";

const EventsPage = () => {

  return (
    <Box spacing={1.5} sx={{ backgroundColor: 'var(--bg-grey-2)' }}>
      <Grid container spacing={2} direction="row" justifyContent="space-between">
        <Grid item >
          <AlignItemsList />
        </Grid>
        <Grid item xs={6} flex={4}>
          <Stack spacing={1.5}>
            <div className="header">
              <div className="header-title">
                <p>About 2,400 results</p>
                <a>+ Add Events
                </a>
              </div>

              <div className="headerOptions">
                <span>Based on your preferences</span>
                <div>
                  <Image
                    src={Boxx}
                    alt=""
                    className="listLogo"
                  />
                  <Image
                    src={List}
                    alt=""
                    className="listLogo"
                  />
                  <span>Sort by:</span>
                  <div className="heroInputDropCon">
                    <select
                      className="heroInputDrop"
                      aria-label="Default select example"
                    >
                      <option selected>Newest</option>
                      <option value="1">Oldest</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <Events />
            <Events />
            <Events />
            <Events />
          </Stack>
        </Grid>
        <Grid item xs={3} flex={1}>
          <Stack spacing={1.5}>
            <ImageAvatars />
            <Box sx={{ maxHeight: 300 }}>
              <ImgMediaCard />
            </Box>
            <Chat />
          </Stack>
        </Grid>
      </Grid>
    </Box >
  );
};

export default EventsPage;