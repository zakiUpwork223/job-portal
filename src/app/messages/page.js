"use client";
import React, { useEffect, useState } from "react";
import ChatLayout from "./_components/ChatLayout";
import RecipientsList from "./_components/RecipientsList";
import { Box } from "@mui/system";
// import Directory from "./_components/Directory";
// import ChatFiles from "./_components/ChatFiles";
import { Card } from "@mui/material";
import { getChatRooms } from "../../../lib/redux/slices/userSlice/userThunk";
import { useDispatch } from "react-redux";
import Chat from "./_components/Chat";
import { useSearchParams } from "next/navigation";
import { withAuth } from "../../../lib/redux/withAuth";
import socket from "../../../lib/services/socket";

const ChatMessages = () => {
  const dispatch = useDispatch();
  const params = useSearchParams();
  const [rooms, setRooms] = useState([]);
  const [receiverId, setReceiverId] = useState("");
  const [roomJoined, setRoomJoined] = useState(false);

  const senderId = params.get("senderId");
  const companyId = params.get("companyId");

  useEffect(() => {
    const newReceiverId = params.get("receiverId");
    if (newReceiverId !== receiverId) {
      setReceiverId(newReceiverId);
    }
  }, [params, receiverId]);

  useEffect(() => {
    const fetchRooms = async () => {
      const response = await dispatch(getChatRooms({ page: 1, limit: 20 }));
      setRooms(response?.payload);
    };
    fetchRooms();
  }, [dispatch]);

  const joinRoom = (senderId, receiverId) => {
    socket.emit("join_room", {
      roomCreaterId: senderId,
      roomAccepterId: receiverId,
    });
    setRoomJoined(true);
  };

  const joinCompanyRoom = (senderId, companyId) => {
    socket.emit("company_join_room", {
      companyRoomCreaterId: senderId,
      companyRoomAccepterId: companyId,
    });
  };
  useEffect(() => {
    if (senderId && receiverId) {
      joinRoom(senderId, receiverId);
    } else if (senderId && companyId) {
      joinCompanyRoom(senderId, companyId);
    }
  }, [senderId, receiverId, companyId]);

  return (
    <Box
      sx={{
        margin: "auto",
        width: "75%",
        marginTop: "80px",
        height: "90vh",
      }}
    >
      <Box sx={{ display: "flex", gap: "10px" }}>
        <Box sx={{ width: "30%" }}>
          <RecipientsList
            roomsList={rooms}
            joinRoom={joinRoom}
            setReceiverId={setReceiverId}
          />
        </Box>
        {roomJoined && (
          <Box sx={{ width: "70%", height: "90vh" }}>
            <ChatLayout
              socket={socket}
              receiverId={receiverId}
              isCompany={companyId}
            />
          </Box>
        )}
        {/* <Box sx={{ width: "28%" }}>
          <Directory />
          <ChatFiles />
        </Box> */}
      </Box>
    </Box>
  );
};

export default withAuth(ChatMessages);
