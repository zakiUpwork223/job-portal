"use client";
import React, { useState, useEffect } from "react";
import Header from "./_components/Header";
import AdsEvents from "../event-detail/_components/AdsEvents";
import { Box, Card, Typography } from "@mui/material";
import Notification from "./_components/Notification";
import SideCard from "./_components/SideCard";
import SearchRightPanel from "../generic-search/_components/SearchRightPanel";
import { getEventNotifications } from "../../../lib/redux/slices/userSlice/userThunk";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";

function NotificationsScreen() {
  const dispatch = useDispatch();
  const router = useRouter();

  const [notificationsData, setNotificationsData] = useState([]);

  const myProfile = useSelector((state) => state.user.userProfile);

  useEffect(() => {
    const fetchNotifications = async () => {
      const response = await dispatch(getEventNotifications(myProfile?.id));
      setNotificationsData(response?.payload?.data);
    };

    fetchNotifications();
  }, [dispatch, myProfile?.id]);
  return (
    <Box sx={{ width: "80%", margin: "auto", marginTop: "80px" }}>
      <Box sx={{ display: "flex", gap: 1 }}>
        <Box sx={{ width: "20%" }}>{/* <SideCard /> */}</Box>
        <Box sx={{ width: "50%" }}>
          {/* <Header /> */}
          <br />
          {notificationsData.length > 0 ? (
            <Notification notificationsData={notificationsData} />
          ) : (
            <Card sx={{ width: "100%", height: "100%" }}>
              <Typography
                sx={{
                  fontSize: "20px",
                  fontWeight: 700,
                  textAlign: "center",
                  mt: 2,
                }}
              >
                No Data Found{" "}
              </Typography>
            </Card>
          )}
        </Box>
        <Box sx={{ width: "30%" }}>
          <SearchRightPanel />
          {/* <AdsEvents />
          <br />
          <AdsEvents /> */}
        </Box>
      </Box>
    </Box>
  );
}

export default NotificationsScreen;
