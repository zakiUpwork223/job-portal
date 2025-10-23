import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMessages } from "../../../../lib/redux/slices/userSlice/userThunk";
import ScrollToBottom from "react-scroll-to-bottom";
import { Button, IconButton, Typography, Paper } from "@mui/material";
import FileInput from "./FileInput";
import ClearIcon from "@mui/icons-material/Clear";
import "../App.css";

const Chat = ({ socket, receiverId, isCompany }) => {
  const dispatch = useDispatch();
  const myProfile = useSelector((state) => state.user.userProfile);
  const [currentMessage, setCurrentMessage] = useState("");
  const [messageList, setMessageList] = useState([]);
  const [roomId, setRoomId] = useState("");
  const [companyRoomId, setCompanyRoomId] = useState("");
  const [attachedFile, setAttachedFile] = useState(null);

  const handleFileChange = (file) => {
    setAttachedFile(file);
  };

  const handleRemoveFile = () => {
    setAttachedFile(null);
  };

  const handleSendClick = () => {
    // console.log("Message sent:", attachedFile);
    setAttachedFile(null);
  };

  const sendMessage = async () => {
    if (currentMessage !== "" || attachedFile) {
      let messageData = null;
      if (!isCompany) {
        messageData = {
          roomId: roomId,
          author: myProfile.id,
          sendTo: receiverId,
          message: currentMessage,
          time:
            new Date(Date.now()).getHours() +
            ":" +
            new Date(Date.now()).getMinutes(),
          file: attachedFile,
        };
        console.log("sending user message");
        console.log("message data", messageData);
        await socket.emit("send_message", messageData);
      } else {
        messageData = {
          roomId: companyRoomId,
          author: myProfile.id,
          type: "user",
          company: isCompany,
          message: currentMessage,
          time:
            new Date(Date.now()).getHours() +
            ":" +
            new Date(Date.now()).getMinutes(),
          file: attachedFile,
        };
        console.log("Message data ", messageData);
        console.log("sending company message");
        await socket.emit("company_send_message", messageData);
      }
      setMessageList((list) => [...list, messageData]);
      setCurrentMessage("");
      setAttachedFile(null);
    }
  };

  useEffect(() => {
    const fetchData = async (roomId) => {
      const room = { roomId };
      const response = await dispatch(getMessages(room));
      setMessageList(response?.payload);
    };
    const handleRoomCreation = (data) => {
      fetchData(data.roomId);
      setRoomId(data.roomId);
    };
    socket.on("room_joined", handleRoomCreation);
    return () => {
      socket.off("room_joined", handleRoomCreation);
    };
  }, [socket]);

  useEffect(() => {
    const handleNotificaionRoomCreation = (data) => {
      console.log("Not room joined", data);
      // fetchData(data.roomId);
      // setRoomId(data.roomId);
    };
    socket.on("notification_room_joined", handleNotificaionRoomCreation);
    return () => {
      socket.off("notification_room_joined", handleNotificaionRoomCreation);
    };
  }, [socket]);

  useEffect(() => {
    const handleMessageNotification = (data) => {
      console.log("Notification data is", data);
    };
    socket.on("receive_notification", handleMessageNotification);
    return () => {
      socket.off("receive_notification", handleMessageNotification);
    };
  }, [socket]);

  useEffect(() => {
    const fetchData = async (roomId) => {
      const room = { roomId };
      const response = await dispatch(getMessages(room));
      setMessageList(response?.payload);
    };
    const handleRoomCreation = (data) => {
      console.log("Room id is ", data.roomId);
      // fetchData(data.roomId);
      setCompanyRoomId(data.roomId);
    };
    socket.on("company_room_joined", handleRoomCreation);
    return () => {
      socket.off("company_room_joined", handleRoomCreation);
    };
  }, [socket]);

  useEffect(() => {
    const handleReceiveMessage = (data) => {
      setMessageList((list) => [...list, data]);
    };
    socket.on("receive_message", handleReceiveMessage);
    return () => {
      socket.off("receive_message", handleReceiveMessage);
    };
  }, [socket]);

  useEffect(() => {
    const handleReceiveMessage = (data) => {
      setMessageList((list) => [...list, data]);
    };
    socket.on("company_receive_message", handleReceiveMessage);
    return () => {
      socket.off("company_receive_message", handleReceiveMessage);
    };
  }, [socket]);

  return (
    <div className="chat-window">
      <div className="chat-header">
        <p>Live Chat</p>
      </div>
      <div className="chat-body">
        <ScrollToBottom className="message-container">
          {messageList?.length > 0 &&
            messageList?.map((messageContent, index) => {
              return (
                <div
                  key={index}
                  className="message"
                  id={myProfile.id === messageContent.author ? "you" : "other"}
                >
                  <div>
                    <div className="message-content">
                      <p>{messageContent.message}</p>
                    </div>
                    <div className="message-meta">
                      <p id="time">{messageContent.time}</p>
                      <p id="author">{messageContent?.User?.firstName}</p>
                    </div>
                  </div>
                </div>
              );
            })}
        </ScrollToBottom>
      </div>
      {attachedFile && (
        <Paper
          style={{ padding: "10px", display: "flex", alignItems: "center" }}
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
      <div className="chat-footer">
        <input
          type="text"
          value={currentMessage}
          placeholder="Hey..."
          onChange={(event) => {
            setCurrentMessage(event.target.value);
          }}
          onKeyPress={(event) => {
            event.key === "Enter" && sendMessage();
          }}
        />
        <button onClick={sendMessage}>&#9658;</button>
      </div>
    </div>
  );
};

export default Chat;
