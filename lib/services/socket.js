import { io } from "socket.io-client";

const socket = io.connect("https://api.spp.community");

export const joinNotificationRoom = (userId) => {
  socket.emit("join_notification_room", { userId });
};

export const setupNetworkNotificationListener = (callback) => {
  socket.on("receive_notification_connection_request", (data) => {
    // console.log("Connect notify data", data);
    callback(data);
  });
};

export const setupMessagesNotificationListener = (callback) => {
  socket.on("receive_notification", (data) => {
    // console.log("Message notify data", data);
    callback(data);
  });
};

export const setupEventNotificationListener = (callback) => {
  socket.on("event_notification_request", (data) => {
    // console.log("Message notify data", data);
    callback(data);
  });
};

export default socket;
