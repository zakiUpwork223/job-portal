"use client";
import React, { useState } from "react";
import { Avatar, Button, Divider, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import socket from "../../../../lib/services/socket";

const UserProfileCard = ({
  userProfile,
  sentRequests,
  connectionRequests,
  setGetData,
}) => {
  console.log("requests sent ", sentRequests);
  console.log("connectionRequests ", connectionRequests);
  const router = useRouter();
  const myProfile = useSelector((state) => state.user.userProfile);
  const myConnections = useSelector((state) => state.user.userConnections);

  const isMyConnection = (array, id) => {
    for (const item of array) {
      if (item.recieverId === id || item.requesterId === id) {
        return true;
      }
    }
    return false;
  };

  const didSentRequest = (array, id) => {
    console.log("array is ", array);
    for (const item of array) {
      if (item.reciever.id === id) {
        return true;
      }
    }
    return false;
  };

  const hasReceivedRequest = (array, id) => {
    console.log("array is ", array);
    for (const item of array) {
      if (item.requester.id === id) {
        return true;
      }
    }
    return false;
  };

  const isConnetion = isMyConnection(myConnections, userProfile.id);
  const didRequestSent = didSentRequest(sentRequests, userProfile.id);
  const didReceiveRequest = hasReceivedRequest(
    connectionRequests,
    userProfile.id
  );
  const isMyOwnProfile = myProfile.id === userProfile.id;
  console.log("My connection", isConnetion);
  console.log("Sent connection Request", didRequestSent);
  console.log("Received connection Request", didReceiveRequest);

  const handleUserProfileClicked = (userId) => {
    router.push(`/view-profile?userId=${userId}`);
  };

  const handleAcceptConnection = (requesterId) => {
    socket.emit("approve_connection_request", {
      requesterId: requesterId,
      recieverId: myProfile?.id,
      userId: myProfile?.id,
    });
    setGetData();
  };

  const handleButtonClick = () => {
    console.log("button click");
    if (isConnetion) {
      console.log("My Connection");
      router.push(
        `/messages?receiverId=${userProfile?.id}&senderId=${myProfile?.id}`
      );
    } else if (didReceiveRequest) {
      console.log("Request Received");
      handleAcceptConnection(userProfile?.id);
    } else {
      console.log("Sending connection request");
      socket.emit("send_connection_request", {
        userId: myProfile?.id,
        recieverId: userProfile?.id,
      });
      setGetData();
    }
  };

  return (
    <>
      <Box
        sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}
      >
        <Box
          sx={{ display: "flex", cursor: "pointer" }}
          onClick={() => handleUserProfileClicked(userProfile.id)}
        >
          <Avatar
            sx={{
              width: 70,
              height: 70,
            }}
            src={userProfile?.profile?.avatar}
            alt=""
          />
          <Box sx={{ marginLeft: "10px" }}>
            <Typography sx={{ fontWeight: "600", fontSize: "20px" }}>
              {userProfile?.firstName}
            </Typography>
            <Typography sx={{ fontSize: "13px" }}>
              {userProfile?.profile?.headTitle}
            </Typography>
            <Box sx={{ display: "flex" }}>
              {userProfile?.profile?.address?.city && (
                <Typography sx={{ fontSize: "13px" }}>
                  {userProfile?.profile?.address?.city}
                </Typography>
              )}
              {userProfile?.profile?.address?.country && (
                <Typography sx={{ fontSize: "13px" }}>
                  , {userProfile?.profile?.address?.country}
                </Typography>
              )}
            </Box>
          </Box>
        </Box>
        {!isMyOwnProfile && (
          <Button
            sx={{
              height: "40px",
              color: didRequestSent ? "grey" : "green",
              fontWeight: "500",
              backgroundColor: didRequestSent ? "white" : "#E4F4EC",
              border: "0.5px solid",
              borderRadius: "10px",
              "&:hover": {
                backgroundColor: "green",
                color: "white",
              },
            }}
            variant="outlined"
            disabled={didRequestSent}
            onClick={handleButtonClick}
          >
            {isConnetion
              ? "Message"
              : didRequestSent
              ? "Pending"
              : didReceiveRequest
              ? "Accept"
              : "Connect"}
          </Button>
        )}
      </Box>
      <Divider sx={{ marginTop: "10px" }} />
    </>
  );
};

export default UserProfileCard;
