"use client";
import React, { useState, useEffect } from "react";
import { Divider, Typography, Card, Box, Button } from "@mui/material";
import Avatar from "@mui/material/Avatar";
import socket from "../../../../lib/services/socket";
import { useDispatch, useSelector } from "react-redux";
import { rejectConnectionRequest } from "../../../../lib/redux/slices/userSlice/userThunk";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { updateNetworkNotificationCount } from "../../../../lib/redux/slices/userSlice/userSlice";

const PeopleRequest = ({
  connectionRequests,
  approvedConnections,
  setGetData,
}) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const myProfile = useSelector((state) => state.user.userProfile);
  const networkNotifications = useSelector(
    (state) => state.user.networkNotificationCount
  );
  const [networkNotificationCount, setNetworkNotificationCount] = useState(0);

  const handleAcceptConnection = (requesterId) => {
    socket.emit("approve_connection_request", {
      requesterId: requesterId,
      recieverId: myProfile?.id,
      userId: myProfile?.id,
    });
    toast.success("Added Connection");
    dispatch(updateNetworkNotificationCount(networkNotifications - 1));
    setGetData();
  };

  useEffect(() => {
    console.log("networkNotificationCount", networkNotifications);
    setNetworkNotificationCount(networkNotifications);
  }, [networkNotifications]);

  const handleRejectConnection = async (requesterId) => {
    dispatch(
      rejectConnectionRequest({ requesterId, recieverId: myProfile?.id })
    )
      .unwrap()
      .then(() => {
        toast.success("Rejected Connection Request");
        console.log("networkNotificationCount", networkNotificationCount);
        dispatch(updateNetworkNotificationCount(networkNotificationCount - 1));
        setGetData();
      })
      .catch(() => {
        toast.error("Failed to Reject Connection");
      });
  };

  const handleUserProfileClicked = (userId) => {
    router.push(`/view-profile?userId=${userId}`);
  };

  return (
    <>
      <Card sx={{ borderRadius: "10px" }}>
        <Typography sx={{ fontSize: "19px", fontWeight: 600, margin: 2 }}>
          Notifications
        </Typography>
        <Divider />
        {connectionRequests?.map((item, index) => (
          <React.Fragment key={index}>
            <Box
              key={index}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                padding: 2,
              }}
            >
              <Box
                sx={{ display: "flex", gap: 2, cursor: "pointer" }}
                onClick={() => handleUserProfileClicked(item?.requester?.id)}
              >
                <Box>
                  <Avatar
                    src={item?.requester?.profile?.avatar}
                    alt={item?.requester?.firstName}
                    sx={{ width: "108px", height: "109px" }}
                  />
                </Box>
                <Box>
                  <Typography sx={{ fontWeight: "600" }}>
                    {item?.requester?.firstName}
                  </Typography>
                  <Typography>
                    View {item?.requester?.firstName} profile
                  </Typography>
                  {/* <Typography>{item.connection}</Typography> */}
                  <Typography>{item?.requester?.profile?.headTitle}</Typography>
                  {item?.requester?.profile?.address?.city && (
                    <Typography>
                      {item?.requester?.profile?.address?.city} ,
                      {item?.requester?.profile?.address?.country}
                    </Typography>
                  )}
                </Box>
              </Box>
              <Box>
                <Button
                  sx={{
                    color: "#016C36",
                    backgroundColor: "#FFFFFF",
                    width: "120px",
                    border: "1px solid #016C36",
                    borderRadius: "12px",
                    fontSize: "13px",
                    mt: 3,
                    textTransform: "none",
                    "&:first-letter": {
                      textTransform: "uppercase",
                    },
                  }}
                  onClick={() => handleAcceptConnection(item?.requester?.id)}
                >
                  Accept
                </Button>
                <Button
                  sx={{
                    color: "#016C36",
                    backgroundColor: "#FFFFFF",
                    width: "120px",
                    border: "1px solid #016C36",
                    borderRadius: "12px",
                    fontSize: "13px",
                    mt: 3,
                    ml: "12px",
                    textTransform: "none",
                    "&:first-letter": {
                      textTransform: "uppercase",
                    },
                  }}
                  onClick={() => handleRejectConnection(item?.requester?.id)}
                >
                  Reject
                </Button>
              </Box>
            </Box>
            {index !== connectionRequests.length - 1 && <Divider />}
          </React.Fragment>
        ))}
        <Divider />
      </Card>
    </>
  );
};

export default PeopleRequest;
