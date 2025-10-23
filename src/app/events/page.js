"use client";
import React, { useState, useEffect } from "react";
import { Box, Container } from "@mui/system";
import TopEvents from "./_components/TopEvents";
import UpcomingEvents from "./_components/UpcomingEvents";
import SaveEvents from "./_components/SaveEvents";
import { useDispatch } from "react-redux";
import {
  getAllEvents,
  getUserEvents,
} from "../../../lib/redux/slices/userSlice/userThunk";
import {
  updateAllEventData,
  updateUserEventData,
} from "../../../lib/redux/slices/userSlice/userSlice";
import { withAuth } from "../../../lib/redux/withAuth";
import { CircularProgress } from "@mui/material";
import Image from "next/image";

const Events = () => {
  const dispatch = useDispatch();

  const [getData, setGetData] = useState(false);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const [allEventsData, setAllEventsData] = useState([]);
  const [userEventsData, setUserEventsData] = useState([]);

  useEffect(() => {
    const fetchAllEvents = async () => {
      try {
        const allEventsresponse = await dispatch(getAllEvents());
        setAllEventsData(allEventsresponse?.payload?.data);
        dispatch(updateAllEventData(allEventsresponse?.payload?.data));
        setLoading(false);
      } catch (error) {
        setLoading(false);
        setFailed(true);
      }
    };
    const fetchEvents = async () => {
      const response = await dispatch(getUserEvents({ page: 1, limit: 5 }));
      setUserEventsData(response?.payload?.data);
      dispatch(updateUserEventData(response?.payload?.data));
    };

    fetchEvents();
    fetchAllEvents();
  }, [getData, dispatch]);

  const reloadPage = () => {
    setGetData(!getData);
  };
  return (
    <Box
      sx={{
        margin: "auto",
        width: "80%",
        marginTop: "80px",
      }}
    >
      {loading ? (
        <Box>
          <Container
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "100vh",
            }}
          >
            <CircularProgress />
          </Container>
        </Box>
      ) : failed ? (
        <Box sx={{ textAlign: "center" }}>
          <Image src={"/error.png"} alt="Error" />
        </Box>
      ) : (
        <>
          <TopEvents reloadPage={reloadPage} />
          <br />
          <SaveEvents eventsData={userEventsData} />
          <br />
          <UpcomingEvents eventsData={allEventsData} />
        </>
      )}
    </Box>
  );
};

export default withAuth(Events);
