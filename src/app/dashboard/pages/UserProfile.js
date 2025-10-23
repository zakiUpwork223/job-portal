import React from "react";

import "../styles/UserProfile.css";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import { Box, Container } from "@mui/system";
import ImgMediaCard from '../_components/Ads/Ads';
import ImageAvatars from "../_components/ActiveFriends/ActiveFriends";
import Chat from "../_components/Chat/Chat";
import ActionAreaCard from "../../view-profile/_components/PublisherProfile";
import PublisherProfileSideBar from "../_components/PublisherProfile/PublisherProfileSideBar";
import ContactUser from "../_components/contactuser/contactuser";
import ConnectUsers from "../_components/Contect/Contect";
import RecipeReviewCard from "../_components/PostCard/PostCard";
import Button from "@/app/_components/button/Button";

const UserProfile = () => {
  return (
    <Box spacing={1.5} sx={{ backgroundColor: 'var(--bg-grey-2)' }}>
      <Grid container spacing={2} direction="row" justifyContent="space-between" >
        <Grid item >
          <PublisherProfileSideBar />
        </Grid>


        <Grid item xs={6} flex={1}>
          <Stack spacing={1.5}>
            <div className="btnsHeader">
              <div>
                <Button
                  text="People"
                  color="var(--text-color-7)"
                  backgroundColor="transparent"
                  border="var(--border-green-1)"
                  margin="0 10px 0 0"
                  fontSize="12px"
                />
                <Button
                  text="Posts"
                  color="var(--text-color-7)"
                  backgroundColor="transparent"
                  margin="0 10px 0 0"
                  border="var(--border-green-1)"
                />
                <Button
                  text="Jobs"
                  color="var(--text-color-7)"
                  backgroundColor="transparent"
                  margin="0 10px 0 0"
                  border="var(--border-green-1)"
                />
                <Button
                  text="Companies"
                  color="var(--text-color-7)"
                  backgroundColor="transparent"
                  border="var(--border-green-1)"
                  margin="0 10px 0 0"
                />
                <Button
                  text="Events"
                  color="var(--text-color-7)"
                  backgroundColor="transparent"
                  border="var(--border-green-1)"
                />
              </div>
              <Button
                text="All Filters"
                color="var(--text-color-7)"
                backgroundColor="transparent"
                border="var(--border-green-1)"
              />
            </div>
            <ContactUser />
            <ConnectUsers />
            <RecipeReviewCard />

          </Stack>
        </Grid>


        <Grid item xs={3} flex={1} >
          <Stack spacing={1.5}>
            <ImageAvatars />
            <Box sx={{ maxHeight: 250 }}>
              <ImgMediaCard />
            </Box>
            <Chat />
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
};
export default UserProfile;