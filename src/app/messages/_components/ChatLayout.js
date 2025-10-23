"use Client";
import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  Card,
  Typography,
  TextField,
  ListItem,
  List,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Paper,
  IconButton,
} from "@mui/material";
import Image from "next/image";
import { FaFileDownload } from "react-icons/fa";
import Divider from "@mui/material/Divider";
import SendIcon from "@mui/icons-material/Send";
import InputAdornment from "@mui/material/InputAdornment";
import ScrollToBottom from "react-scroll-to-bottom";
import { useDispatch, useSelector } from "react-redux";
import { getMessages } from "../../../../lib/redux/slices/userSlice/userThunk";
import { getUserProfile } from "../../../../lib/redux/slices/userSlice/userThunk";
import "../App.css";
import ClearIcon from "@mui/icons-material/Clear";
import FileInput from "./FileInput";

const ChatLayout = ({ socket, receiverId, isCompany }) => {
  const dispatch = useDispatch();
  const myProfile = useSelector((state) => state.user.userProfile);
  const [currentMessage, setCurrentMessage] = useState("");
  const [messageList, setMessageList] = useState([]);
  const [roomId, setRoomId] = useState("");
  const [receiverProfile, setReceiverProfile] = useState(null);
  const [attachedFile, setAttachedFile] = useState(null);
  const [settledReceiverId, setSettledReceiverId] = useState("");

  const messageContainerRef = useRef();

  const handleFileChange = (file) => {
    setAttachedFile(file);
  };

  const handleRemoveFile = () => {
    setAttachedFile(null);
  };

  const handleSendClick = () => {
    setAttachedFile(null);
  };

  const isImage = (url) => {
    if (typeof url === "string") {
      const imageExtensions = ["jpg", "jpeg", "png", "gif", "bmp", "webp"]; // Add more extensions as needed
      const extension = url.slice(((url.lastIndexOf(".") - 1) >>> 0) + 2);
      return imageExtensions.includes(extension.toLowerCase());
    } else {
      return isImage(url.name);
    }
  };

  const sendMessage = async () => {
    if (currentMessage !== "" || attachedFile) {
      let messageData = null;
      if (!isCompany) {
        messageData = {
          roomId: roomId,
          author: myProfile.id,
          sendTo: settledReceiverId,
          message: currentMessage,
          time: `${new Date(Date.now()).getHours()}:${new Date(
            Date.now()
          ).getMinutes()}`,
          file: attachedFile,
        };
        await socket.emit("send_message", messageData);
      } else {
        messageData = {
          roomId: companyRoomId,
          author: myProfile.id,
          type: "user",
          company: isCompany,
          message: currentMessage,
          time: `${new Date(Date.now()).getHours()}:${new Date(
            Date.now()
          ).getMinutes()}`,
          file: attachedFile,
        };
        await socket.emit("company_send_message", messageData);
      }
      const messageDataWithAvatar = {
        ...messageData,
        User: {
          firstName: myProfile?.name,
          profile: { avatar: myProfile?.avatar },
        },
      };
      setMessageList((list) => [...list, messageDataWithAvatar]);
      setCurrentMessage("");
      setAttachedFile(null);
    }
  };

  useEffect(() => {
    const fetchUser = async () => {
      const response = await dispatch(getUserProfile(receiverId));
      setReceiverProfile(response?.payload);
    };
    if (receiverId) {
      fetchUser();
      setSettledReceiverId(receiverId);
    }
  }, [receiverId]);

  useEffect(() => {
    const fetchData = async (roomId) => {
      const room = { roomId };
      const response = await dispatch(getMessages(room));
      setMessageList(response?.payload);
    };
    if (roomId) fetchData(roomId);
  }, [roomId]);

  useEffect(() => {
    const handleRoomCreation = (data) => {
      setRoomId(data.roomId);
    };
    socket.on("room_joined", handleRoomCreation);
    return () => {
      socket.off("room_joined", handleRoomCreation);
    };
  }, [socket]);

  useEffect(() => {
    const handleReceiveMessage = (data) => {
      setMessageList((list) => [...list, data]);
      scrollToBottom();
    };
    socket.on("receive_message", handleReceiveMessage);
    return () => {
      socket.off("receive_message", handleReceiveMessage);
    };
  }, [socket, messageList]);

  useEffect(() => {
    scrollToBottom();
  }, [messageList]);

  const scrollToBottom = () => {
    if (messageContainerRef.current) {
      messageContainerRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <Card
        sx={{
          padding: 2,
          height: "90vh",
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
          <Box>
            <List sx={{ overflow: "hidden" }}>
              <ListItem>
                <ListItemAvatar>
                  <Avatar
                    src={receiverProfile?.profile?.avatar}
                    alt={receiverProfile?.firstName}
                    sx={{ width: "75px", height: "75px" }}
                  />
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Typography
                      variant="body2"
                      color="text.primary"
                      sx={{
                        fontSize: "25px",
                        fontWeight: "700",
                        marginLeft: "30px",
                      }}
                    >
                      {receiverProfile?.firstName}
                    </Typography>
                  }
                />
                <Divider />
              </ListItem>
            </List>
            <Divider />
          </Box>

          <List sx={{ flex: "1", overflowY: "auto", mb: 8 }}>
            <ScrollToBottom className="message-container">
              {messageList?.map((messageContent, index) => (
                <Box
                  className="message"
                  key={index}
                  sx={{
                    display: "flex",
                    gap: 2,
                    marginTop: 3,
                    justifyContent:
                      myProfile.id === messageContent.author
                        ? "flex-end"
                        : "flex-start",
                  }}
                >
                  {myProfile.id !== messageContent.author && (
                    <Box>
                      <Avatar
                        src={messageContent?.User?.profile?.avatar}
                        alt={messageContent?.User?.firstName}
                      />
                    </Box>
                  )}
                  <Box>
                    <Paper
                      sx={{
                        p: "5px",
                        borderRadius: "10px",
                        backgroundColor:
                          myProfile.id === messageContent.author
                            ? "#016C36"
                            : "#F1F1F1",
                        color:
                          myProfile.id !== messageContent.author
                            ? "#000000"
                            : "#FFFFFF",
                        marginBottom: "10px",
                        maxWidth: "300px",
                        wordWrap: "break-word",
                      }}
                    >
                      {messageContent.file && isImage(messageContent.file) && (
                        <Image
                          src={messageContent.file}
                          alt={""}
                          height={280}
                          width={280}
                          style={{ padding: 2 }}
                        />
                      )}
                      {messageContent.file && !isImage(messageContent.file) && (
                        <a
                          href={messageContent.files}
                          target="_blank"
                          // onClick={handleDownloadResume}
                          style={{ display: "block", marginTop: "1rem" }}
                        >
                          <FaFileDownload /> Download File
                        </a>
                      )}
                      <Typography sx={{ backgroundColor: "transparent" }}>
                        {messageContent.message}
                      </Typography>
                    </Paper>
                  </Box>
                  {myProfile.id === messageContent.author && (
                    <Box>
                      <Avatar
                        src={messageContent?.User?.profile?.avatar}
                        alt={messageContent?.User?.firstName}
                      />
                    </Box>
                  )}
                </Box>
              ))}
              <div ref={messageContainerRef} />
            </ScrollToBottom>
          </List>

          <Box
            sx={{
              display: "flex",
              gap: 2,
              paddingLeft: 2,
              paddingRight: 2,
              justifyContent: "space-between",
              position: "absolute",
              bottom: 0,
              left: 0,
              width: "100%",
              paddingBottom: 2,
            }}
          >
            {attachedFile && (
              <Paper
                style={{
                  padding: "10px",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Typography variant="body2" style={{ flex: 1 }}>
                  {attachedFile.name}
                </Typography>
                <IconButton onClick={handleRemoveFile} size="small">
                  <ClearIcon />
                </IconButton>
              </Paper>
            )}

            <FileInput onFileChange={handleFileChange} />
            <TextField
              placeholder="Type a message"
              variant="outlined"
              fullWidth
              sx={{
                border: "3px solid #016B36",
                backgroundColor: "white",
                borderRadius: "14px",
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "unset",
                },
              }}
              value={currentMessage}
              onChange={(event) => {
                setCurrentMessage(event.target.value);
              }}
              onKeyDown={(event) => {
                event.key === "Enter" && sendMessage();
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <SendIcon
                      sx={{ cursor: "pointer", color: "#016B36" }}
                      onClick={sendMessage}
                    />
                  </InputAdornment>
                ),
              }}
            />
          </Box>
        </Box>
      </Card>
    </>
  );
};

export default ChatLayout;
