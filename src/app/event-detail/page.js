"use client";
import { useState, useEffect } from "react";
import EventsProfile from "./_components/EventsProfile";
import EventsDescription from "./_components/EventsDescription";
import EventsSpeakers from "./_components/EventsSpeakers";
import SearchRightPanel from "../generic-search/_components/SearchRightPanel";
import Box from "@mui/material/Box";
import { CircularProgress, Grid } from "@mui/material";
import DeleteEventModal from "./_components/DeleteEventModal";
import { useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";
import { withAuth } from "../../../lib/redux/withAuth";
import {
  getAllEvents,
  getUserEvents,
} from "../../../lib/redux/slices/userSlice/userThunk";
import {
  updateAllEventData,
  updateUserEventData,
} from "../../../lib/redux/slices/userSlice/userSlice";
import { useDispatch } from "react-redux";
import { Container } from "@mui/system";
import Image from "next/image";

function EventDetail() {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const params = useSearchParams();
  const eventId = params.get("eventId");
  const allEvents = params.get("allEvents");
  const myEvent = params.get("myEvent");

  useEffect(() => {
    const fetchUserEvents = async () => {
      try {
        const payload = { page: 1, limit: 20 };
        const allEventsresponse = await dispatch(getUserEvents(payload));
        dispatch(updateUserEventData(allEventsresponse?.payload?.data));
        setLoading(false);
      } catch (error) {
        setLoading(false);
        setFailed(true);
      }
    };
    const fetchAllEvents = async () => {
      const payload = { page: 1, limit: 20 };
      const allEventsresponse = await dispatch(getAllEvents(payload));
      dispatch(updateAllEventData(allEventsresponse?.payload?.data));
    };
    fetchAllEvents();
    fetchUserEvents();
  }, []);

  const userData = useSelector((state) => state.user.userProfile);
  const userEventsData = useSelector((state) => state.user.userEvents);
  const allEventsData = useSelector((state) => state.user.allEvents);
  let eventDetails;
  if (allEvents) {
    eventDetails = allEventsData.find((obj) => obj.id === eventId);
  } else {
    eventDetails = userEventsData.find((obj) => obj.id === eventId);
  }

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
        <Grid width="100%" sx={{ display: "flex", gap: 1 }}>
          <Grid width="75%">
            <Box>
              {eventDetails && (
                <>
                  <EventsProfile
                    eventData={eventDetails}
                    myEvent={myEvent}
                    userId={userData?.id}
                  />
                  <br />
                  <EventsDescription eventData={eventDetails} />
                  <br />
                  <EventsSpeakers eventData={eventDetails} />
                </>
              )}
            </Box>
          </Grid>
          <Grid width="25%">
            <Box>
              <SearchRightPanel />
            </Box>
          </Grid>
        </Grid>
      )}
    </Box>
  );
}

export default withAuth(EventDetail);
