"use client";
import React from "react";
import { useState, useEffect } from "react";
import {
  Card,
  Typography,
  Box,
  Button,
  IconButton,
  Avatar,
} from "@mui/material";
import Image from "next/image";
import AttendModal from "./AttendModal";
import { Menu, MenuItem } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import CreateEvents from "@/app/events/_components/CreateEvents";
import DeleteEventModal from "./DeleteEventModal";
import EditEventModal from "./EditEventModal";
import Attendees from "./Attendees";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { attendEvent } from "../../../../lib/redux/slices/userSlice/userThunk";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import socket from "../../../../lib/services/socket";

const EventsProfile = ({ eventData, myEvent, userId }) => {
  const dispatch = useDispatch();
  const myProfile = useSelector((state) => state.user.userProfile);
  const [isAttending, setIsAttending] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAttendModalOpen, setIsAttendModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isAttendeesModalOpen, setIsAttendeesModalOpen] = useState(false);

  const open = Boolean(anchorEl);
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleMenuItemClick = () => {
    handleClose();
  };

  const handleEditModalOpen = () => {
    setIsEditModalOpen(true);
  };
  const handleEditModalClose = () => {
    setIsEditModalOpen(false);
  };
  const handleDeleteModalOpen = () => {
    setIsDeleteModalOpen(true);
  };
  const handleDeleteModalClose = () => {
    setIsDeleteModalOpen(false);
  };
  const handleAttendModalOpen = () => {
    setIsAttendModalOpen(true);
  };
  const handleAttendModalClose = () => {
    setIsAttendModalOpen(false);
  };
  const handleAttendeesModalOpen = () => {
    setIsAttendeesModalOpen(true);
  };
  const handleAttendeesModalClose = () => {
    setIsAttendeesModalOpen(false);
  };
  const handleAttendEvent = () => {
    const payload = { eventId: eventData?.id };
    dispatch(attendEvent(payload))
      .unwrap()
      .then((res) => {
        toast.success("Event Attend Status is updated.");
        if (res?.attending) {
          const eventNotObj = {
            userId: myProfile?.id,
            organizer: eventData?.organizer,
            eventId: eventData?.id,
          };
          socket.emit("event_connection_notification", eventNotObj);
        }
        setTimeout(() => window.location.reload(), 1000);
      })
      .catch(() => {
        toast.error("Failed to change status of event attend.");
      });
  };
  useEffect(() => {
    const attendee = eventData?.attendes?.filter(
      (item) => item?.attende?.id === userId
    );
    if (attendee.length !== 0) {
      setIsAttending(true);
    } else {
      setIsAttending(false);
    }
  }, [handleAttendEvent]);
  return (
    <div>
      <Card sx={{ borderRadius: "10px" }}>
        <Image
          alt="profile_image"
          src={eventData?.logo}
          style={{ width: "100%" }}
          width={200}
          height={570}
        />
        <Box sx={{ padding: 2 }}>
          <Typography sx={{ fontSize: "30px", fontWeight: 500, mt: 3 }}>
            {eventData?.title}
          </Typography>
          <Typography sx={{ fontSize: "14px", fontWeight: 500, mt: 1 }}>
            Event by {eventData?.User?.firstName}
          </Typography>
          <Box sx={{ display: "flex", gap: 1 }}>
            <Box sx={{ mt: 2 }}>
              <Image
                alt="events_job"
                src="/event_work.png"
                width={20}
                height={20}
              />
            </Box>
            <Box>
              <Typography sx={{ fontSize: "14px", fontWeight: 500, mt: 2 }}>
                {eventData?.startDate}, {eventData?.startTime} -{" "}
                {eventData?.endDate}, {eventData?.endTime}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
            {/* <Box>
              <Image alt="mic_image" src="/mic.png" width={14} height={19} />
            </Box> */}
            <Box>
              <Typography sx={{ fontSize: "14px", fontWeight: 500 }}>
                {eventData?.eventType}
              </Typography>
            </Box>
          </Box>
          <Box
            sx={{ display: "flex", cursor: isAttending && "pointer" }}
            onClick={() => {
              if (isAttending) {
                handleAttendeesModalOpen();
              }
            }}
          >
            {eventData?.attendes?.length !== 0 &&
              eventData?.attendes?.map((item, key) => (
                <Avatar
                  key={key}
                  src={item?.attende?.profile?.avatar}
                  alt={"item.name"}
                  sx={{
                    width: "20px",
                    height: "20px",
                    mt: 2,
                    marginLeft: key !== 0 && "-8px",
                    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.7)",
                  }}
                />
              ))}

            <Typography
              sx={{ fontSize: "14px", fontWeight: 500, mt: 2, marginLeft: 1 }}
            >
              {eventData?.attendes.length} attendee(s)
            </Typography>
          </Box>

          <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
            {/* <Box>
              <AttendModal onOpen={isModalOpen} onClose={handleCloseModal} />
            </Box>
            <Box>
              <Button
                sx={{
                  width: "90px",
                  display: "flex",
                  float: "right",
                  backgroundColor: "#white",
                  color: "#016C36",
                  border: "1px solid #016C36",
                  borderRadius: "18px",
                  textTransform: "none",
                  "&:first-letter": {
                    textTransform: "uppercase",
                  },
                }}
              >
                Share
              </Button>
            </Box> */}
            {myEvent ? (
              <Box sx={{ cursor: "pointer" }}>
                <IconButton
                  aria-label="more"
                  id="long-button"
                  aria-controls={open ? "long-menu" : undefined}
                  aria-expanded={open ? "true" : undefined}
                  aria-haspopup="true"
                  onClick={handleMenuClick}
                >
                  <MoreVertIcon />
                </IconButton>
                {/* <Image
                alt="more-menu-icon"
                src="/more-menu.png"
                height={40}
                width={40}
              /> */}
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleClose}
                >
                  {/* <MenuItem onClick={handleMenuItemClick}>
                  <CreateEvents
                    onOpen={isModalOpen}
                    onClose={handleCloseModal}
                  />
                </MenuItem> */}

                  <MenuItem onClick={handleDeleteModalOpen}>
                    <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                      <Box sx={{ color: "#016C36", mt: "4px" }}>
                        <DeleteIcon />
                      </Box>
                      <Box>Delete Event</Box>
                    </Box>
                  </MenuItem>
                  <MenuItem onClick={handleEditModalOpen}>
                    <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                      <Box sx={{ color: "#016C36", mt: "4px" }}>
                        <EditIcon />
                      </Box>
                      <Box>Edit Event</Box>
                    </Box>
                  </MenuItem>
                </Menu>
              </Box>
            ) : (
              <Button
                sx={{
                  width: "100%",
                  height: "38px",
                  borderRadius: "7.13px",
                  border: "0.89px solid #016C36",
                  fontSize: "12.48px",
                  fontWeight: "600",
                  color: isAttending ? "white" : "#016C36",
                  margin: "auto",
                  backgroundColor: isAttending && "#006d34",
                  transition: "background-color 0.3s",
                  "&:hover": {
                    backgroundColor: isAttending ? "#018540" : "#e6e6e6",
                  },
                }}
                onClick={
                  isAttending ? handleAttendModalOpen : handleAttendEvent
                }
              >
                {isAttending ? "Leave" : "Attend"}
              </Button>
            )}
          </Box>
        </Box>
      </Card>
      {isEditModalOpen && (
        <EditEventModal
          openModal={isEditModalOpen}
          handleModalClose={handleEditModalClose}
          eventData={eventData}
        />
      )}
      {isDeleteModalOpen && (
        <DeleteEventModal
          openModal={isDeleteModalOpen}
          handleModalClose={handleDeleteModalClose}
          eventId={eventData?.id}
        />
      )}
      {isAttendModalOpen && (
        <AttendModal
          openModal={isAttendModalOpen}
          handleModalClose={handleAttendModalClose}
          handleAttendEvent={handleAttendEvent}
        />
      )}
      {isAttendeesModalOpen && (
        <Attendees
          open={isAttendeesModalOpen}
          handleClose={handleAttendeesModalClose}
          attendees={eventData?.attendes}
        />
      )}
    </div>
  );
};

export default EventsProfile;
