"use client";
import React, { useEffect, useState } from "react";
import { Typography, Card, Box, Avatar, Divider } from "@mui/material";
import { getUserEvents } from "../../../../lib/redux/slices/userSlice/userThunk";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { updateUserEventData } from "../../../../lib/redux/slices/userSlice/userSlice";

const SaveEventsDetail = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [eventsData, setEventsData] = useState([]);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    const fetchEvents = async () => {
      dispatch(getUserEvents({ page: 1, limit: 10 }))
        .unwrap()
        .then((res) => {
          setEventsData(res.data);
          setTotalCount(res.count);
          dispatch(updateUserEventData(res.data));
        })
        .catch(() => {});
    };

    fetchEvents();
  }, [dispatch]);

  const handleEventClick = (index) => {
    router.push(`/event-detail?eventId=${eventsData[index].id}&myEvent=true`);
  };

  return (
    <div>
      <Card sx={{ borderRadius: "10px" }}>
        <Box sx={{ margin: 2, mb: 3, mt: 3 }}>
          <Typography
            sx={{ color: "#202020", fontSize: "20px", fontWeight: 500 }}
          >
            {totalCount} Events
          </Typography>
        </Box>
        <Divider />
        <Box sx={{ margin: 2 }}>
          {eventsData?.length > 0 &&
            eventsData?.map((event, index) => (
              <Box
                key={event.id}
                sx={{ display: "flex", gap: 1, cursor: "pointer" }}
                onClick={() => handleEventClick(index)}
              >
                <Box sx={{ mt: 3 }}>
                  <Avatar
                    alt="company-logo"
                    src={event.logo}
                    sx={{ width: "62px", height: "62px" }}
                  />
                </Box>
                <Box>
                  <Box>
                    <Typography sx={{ fontSize: "14px", mt: 3 }}>
                      {event?.title}
                    </Typography>
                  </Box>
                  <Box sx={{ display: "flex", gap: "5px" }}>
                    <Box>
                      <Typography sx={{ fontSize: "14px" }}>
                        {event?.upcomingEvent}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography sx={{ fontSize: "14px" }}>
                        {event?.startDate}
                      </Typography>
                    </Box>
                    <Box> - </Box>
                    <Box>
                      <Typography sx={{ fontSize: "14px" }}>
                        {event?.endDate}
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: "flex", gap: "5px" }}>
                    <Box>
                      <Typography sx={{ fontSize: "14px" }}>
                        {event?.eventType} {" •"}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography sx={{ fontSize: "14px" }}>
                        {event?.User?.firstName}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Box>
            ))}
        </Box>
      </Card>
    </div>
  );
};

export default SaveEventsDetail;
