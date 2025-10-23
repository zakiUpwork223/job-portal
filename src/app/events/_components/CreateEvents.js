"use client";
import * as React from "react";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";
import {
  Typography,
  Box,
  TextField,
  MenuItem,
  Autocomplete,
  Select,
  Chip,
  Avatar,
} from "@mui/material";
import Image from "next/image";
import { useState, useEffect } from "react";
import CloseIcon from "@mui/icons-material/Close";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import InputAdornment from "@mui/material/InputAdornment";
import EventIcon from "@mui/icons-material/Event";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import EventModal from "./EventModal";
import { usePathname } from "next/navigation";
import EditIcon from "@mui/icons-material/Edit";
import { useDispatch, useSelector } from "react-redux";
import dayjs from "dayjs";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useFormik } from "formik";
import * as Yup from "yup";
import { createEvent } from "../../../../lib/redux/slices/userSlice/userThunk";
import CustomDropdownItem from "./CustomDropdownItem";
import { TimePicker } from "@mui/x-date-pickers";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import TimezoneSelect from "react-timezone-select";
import { getConnectedUsers } from "../../../../lib/redux/slices/userSlice/userThunk";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  width: "70%",
  height: "100vh",
  overflowY: "auto",
};

export default function CreateEvents({ id, reloadPage }) {
  const dispatch = useDispatch();
  const myProfile = useSelector((state) => state.user.userProfile);

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [connectedUsers, setConnectedUsers] = useState([]);

  const [selectedFile, setSelectedFile] = useState(null);
  const [shouldClose, setShouldClose] = useState(false);
  const [timezones, setTimezones] = useState([]);
  const [selectedTimezone, setSelectedTimezone] = useState(
    Intl.DateTimeFormat().resolvedOptions().timeZone
  );
  const [selectedItem, setSelectedItem] = useState({});
  const [selectedSpeakers, setSelectedSpeakers] = useState([]);
  const [startDate, setStartDate] = useState(dayjs());
  const [endDate, setEndDate] = useState(dayjs());
  const [startTime, setStartTime] = useState(dayjs());
  const [endTime, setEndTime] = useState(dayjs());

  useEffect(() => {
    const fetchUserConnections = async () => {
      try {
        const response = await dispatch(getConnectedUsers());
        setConnectedUsers(response?.payload);
      } catch (error) {
        console.log("error occurred", error);
      }
    };
    if (open) {
      fetchUserConnections();
    }
  }, [open]);

  useEffect(() => {
    const getTimezoneOptions = () => {
      const offset = new Date().getTimezoneOffset();
      const offsetHours = Math.abs(offset) / 60;
      const offsetSign = offset >= 0 ? "+" : "-";

      const getTimezoneName = (offset) => {
        const date = new Date();
        const utc = date.getTime() + date.getTimezoneOffset() * 60000;
        const newDate = new Date(utc + offset * 3600000);
        return newDate.toLocaleTimeString("en", { timeZoneName: "long" });
      };

      const timezones = [];
      for (let i = -12; i <= 12; i++) {
        const offsetStr = `${offsetSign}${String(i).padStart(2, "0")}:00`;
        const timezoneName = getTimezoneName(offsetStr);
        timezones.push({
          value: offsetStr,
          label: `${offsetStr} (${timezoneName})`,
        });
      }

      return timezones;
    };

    setTimezones(getTimezoneOptions());
  }, []);

  const handleMenuItemChange = ({ imageSrc, text }) => {
    setSelectedItem({ imageSrc, text });
  };

  //   const handleTimezoneChange = (event) => {
  //     setSelectedTimezone(event.target.value);
  //   };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setSelectedFile(file);
  };
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("lg"));

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSpeakerChange = (e, newValue) => {
    // console.log("New value is", newValue);
    setSelectedSpeakers(
      newValue.map((connection) =>
        connection?.requesterId === myProfile?.id
          ? connection?.reciever?.id
          : connection?.requester?.id
      )
    );
  };

  const pathname = usePathname();
  const isCreateEventsPath = pathname === "/eventdetail";

  const formik = useFormik({
    initialValues: {
      title: "",
      eventType: "",
      startTime: "",
      endTime: "",
      startDate: "",
      endDate: "",
      description: "",
      topic: "",
      logo: null,
      speakers: [],
    },
    onSubmit: async (data) => {
      console.log("Form submitted");
      const allEventData = { ...data };
      if (id) {
        dispatch(updateExperience({ data: allEventData, id }))
          .unwrap()
          .then(() => {
            // workAdded();
            toast.success("Experience updated successfully");
          })
          .catch(() => {
            // setEnableButton(true);
            toast.error("Failed to update experience");
          });
      } else {
        const formData = new FormData();
        console.log("Speakers ids are", selectedSpeakers);
        formData.append("title", formik.values.title);
        formData.append("eventType", formik.values.eventType);
        formData.append("timezone", selectedTimezone);
        formData.append("startTime", formik.values.startTime);
        formData.append("endTime", formik.values.endTime);
        formData.append("startDate", formik.values.startDate);
        formData.append("endDate", formik.values.endDate);
        formData.append("description", formik.values.description);
        formData.append("topic", formik.values.topic);
        formData.append("logo", selectedFile);
        formData.append("speakers", JSON.stringify(selectedSpeakers));
        dispatch(createEvent(formData))
          .unwrap()
          .then((res) => {
            toast.success("Event created successfully");
            formik.resetForm();
            handleCloseModal();
            handleClose();
            reloadPage();
          })
          .catch(() => {
            toast.error("Failed to create an event");
          });
      }
    },
    // validationSchema: Yup.object({
    //   title: Yup.string().required("Event title is required"),
    //   eventType: Yup.string().required("Event Type is required"),
    // }),
  });

  useEffect(() => {
    formik.setFieldValue("startDate", startDate?.format("MM/DD/YYYY"));
  }, [startDate]);

  useEffect(() => {
    formik.setFieldValue("endDate", endDate?.format("MM/DD/YYYY"));
  }, [endDate]);

  useEffect(() => {
    formik.setFieldValue("startTime", startTime?.format("hh:mm A"));
  }, [startTime]);

  useEffect(() => {
    formik.setFieldValue("endTime", endTime?.format("hh:mm A"));
  }, [endTime]);

  return (
    <div>
      <Button
        sx={{
          border: isCreateEventsPath ? "" : "1px solid Green",
          borderRadius: isCreateEventsPath ? "" : "15px",
          height: "40px",
          mt: isCreateEventsPath ? "" : "32px",
          mr: isCreateEventsPath ? "" : "20px",
          textTransform: "none",
          "&:first-letter": {
            textTransform: "uppercase",
          },
          display: "flex",
          alignItems: "center",
        }}
        onClick={handleOpen}
      >
        <Box sx={{ display: "flex", alignItems: "center" }}>
          {isCreateEventsPath ? <EditIcon sx={{ color: "#016C36" }} /> : null}
          <Typography
            sx={{
              color: isCreateEventsPath ? "black" : "Green",
              padding: isCreateEventsPath ? "" : "8px",
              fontSize: isCreateEventsPath ? "16px" : "14px",
              fontWeight: isCreateEventsPath ? "" : "600",
              marginLeft: isCreateEventsPath ? "8px" : "0",
            }}
          >
            {isCreateEventsPath ? "Edit Event" : "Create Events"}
          </Typography>
        </Box>
      </Button>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Box
            sx={{
              position: "relative",
              float: "right",
              zIndex: "100",
              cursor: "pointer",
            }}
          >
            <CloseIcon
              onClick={() => (setShouldClose ? handleClose() : null)}
            />
          </Box>
          <Typography sx={{ ml: "10px", fontSize: "24px" }}>
            Create an Event
          </Typography>
          <Box
            sx={{
              textAlign: "center",
              backgroundColor: "#F8F8F8",
              paddingBottom: "30px",
              paddingTop: "30px",
            }}
          >
            <label htmlFor="image-upload-input">
              <Image
                alt="image-upload"
                src="/upload-image.png"
                width={100}
                height={100}
                style={{ cursor: "pointer" }}
              />
              <Typography>Upload Cover Image</Typography>
              <Typography sx={{ color: "#CACACA" }}>
                Minimum width 480 pixels, 16:9 recommended
              </Typography>
            </label>
            <input
              id="image-upload-input"
              type="file"
              accept="image/*"
              style={{ display: "none", cursor: "pointer" }}
              onChange={handleFileChange}
            />
            {selectedFile && (
              <Typography>{selectedFile.name} Selected</Typography>
            )}
          </Box>
          <Box sx={{ padding: "20px" }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-around",
                mt: 3,
                flexDirection: isSmallScreen ? "column" : "row",
              }}
            >
              <Box>
                {/* <Box>
                  <Typography>Organizer</Typography>
                  <FormControl fullWidth sx={{ mt: 1 }}>
                     <Select
                      value={
                        <>
                          <Image
                            src={selectedItem?.imageSrc}
                            alt="dropdown-icon"
                            width={25}
                            height={25}
                            style={{ marginRight: "8px" }}
                          />
                          {selectedItem?.text}
                        </>
                      }
                      sx={{
                        border: "1px solid #016B36",
                        backgroundColor: "white",
                        borderRadius: "20px",
                        "& .MuiOutlinedInput-notchedOutline": {
                          border: "unset",
                        },
                      }}
                      onChange={() => {}}
                    >
                      <CustomDropdownItem
                        imageSrc={myProfile.avatar}
                        text={myProfile.name}
                        onSelect={handleMenuItemChange}
                      />
                    </Select> */}
                {/* </FormControl>
                </Box>  */}
                <Box sx={{ mt: 3 }}>
                  <Typography>Event name</Typography>
                  <TextField
                    variant="outlined"
                    sx={{
                      mt: 1,
                      width: "400px",
                      border: "1px solid #016B36",
                      backgroundColor: "white",
                      borderRadius: "20px",
                      "& .MuiOutlinedInput-notchedOutline": {
                        border: "unset",
                      },
                    }}
                    value={formik.values.title}
                    onChange={(event) => {
                      formik.setFieldValue("title", event.target.value);
                    }}
                  />
                </Box>
                <Box sx={{ mt: 3 }}>
                  <Typography>Start time</Typography>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <TimePicker
                      placeholder="Start Time"
                      value={startTime}
                      onChange={(newValue) => setStartTime(newValue)}
                      sx={{
                        mt: 1,
                        width: "400px",
                        border: "1px solid #016B36",
                        backgroundColor: "white",
                        borderRadius: "20px",
                        "& .MuiOutlinedInput-notchedOutline": {
                          border: "unset",
                        },
                      }}
                    />
                  </LocalizationProvider>
                </Box>
                <Box sx={{ mt: 3 }}>
                  <Typography>Start Date</Typography>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      placeholder="Start Time"
                      value={endDate}
                      onChange={(newValue) => setStartDate(newValue)}
                      sx={{
                        mt: 1,
                        width: "400px",
                        border: "1px solid #016B36",
                        backgroundColor: "white",
                        borderRadius: "20px",
                        "& .MuiOutlinedInput-notchedOutline": {
                          border: "unset",
                        },
                      }}
                    />
                  </LocalizationProvider>
                </Box>
              </Box>

              <Box>
                <Box>
                  <Typography>Event Type</Typography>
                  <TextField
                    select
                    variant="outlined"
                    sx={{
                      mt: 1,
                      width: "400px",
                      border: "1px solid #016B36",
                      backgroundColor: "white",
                      borderRadius: "20px",
                      "& .MuiOutlinedInput-notchedOutline": {
                        border: "unset",
                      },
                    }}
                    value={formik.values.eventType}
                    onChange={(event) => {
                      formik.setFieldValue("eventType", event.target.value);
                    }}
                  >
                    <MenuItem value="" disabled></MenuItem>
                    <MenuItem value="ONLINE">ONLINE</MenuItem>
                    <MenuItem value="OFFLINE">OFFLINE</MenuItem>
                  </TextField>
                </Box>
                <Box sx={{ mt: 3 }}>
                  <Typography>Timezone</Typography>
                  <TimezoneSelect
                    value={selectedTimezone}
                    onChange={setSelectedTimezone}
                    style={{
                      mt: 1,
                      width: "400px",
                      border: "1px solid #016B36",
                      backgroundColor: "white",
                      borderRadius: "20px",
                      "& .MuiOutlinedInput-notchedOutline": {
                        border: "unset",
                      },
                    }}
                  />
                </Box>
                <Box sx={{ mt: 3 }}>
                  <Typography>End time</Typography>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <TimePicker
                      placeholder="Start Time"
                      value={startTime}
                      onChange={(newValue) => setEndTime(newValue)}
                      sx={{
                        mt: 1,
                        width: "400px",
                        border: "1px solid #016B36",
                        backgroundColor: "white",
                        borderRadius: "20px",
                        "& .MuiOutlinedInput-notchedOutline": {
                          border: "unset",
                        },
                      }}
                    />
                  </LocalizationProvider>
                </Box>
                <Box sx={{ mt: 3 }}>
                  <Typography>End Date</Typography>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      placeholder="End Time"
                      value={endDate}
                      onChange={(newValue) => setEndDate(newValue)}
                      sx={{
                        mt: 1,
                        width: "400px",
                        border: "1px solid #016B36",
                        backgroundColor: "white",
                        borderRadius: "20px",
                        "& .MuiOutlinedInput-notchedOutline": {
                          border: "unset",
                        },
                      }}
                    />
                  </LocalizationProvider>
                </Box>
              </Box>
            </Box>
            <Box sx={{ mt: 4 }}>
              <Typography>Description</Typography>
              <TextField
                placeholder="Ex: topic, schedule, etc."
                type="text"
                variant="outlined"
                fullWidth
                sx={{
                  mt: 1,
                  width: "100%",
                  height: "100px",
                  border: "1px solid #016B36",
                  backgroundColor: "white",
                  borderRadius: "20px",
                  "& .MuiOutlinedInput-notchedOutline": {
                    border: "unset",
                  },
                }}
                value={formik.values.description}
                onChange={(event) => {
                  formik.setFieldValue("description", event.target.value);
                }}
              />
            </Box>
            <Box sx={{ mt: 4 }}>
              <Typography>Speakers</Typography>
              <Autocomplete
                multiple
                id="autocomplete"
                options={connectedUsers}
                getOptionLabel={(connection) =>
                  connection?.requesterId === myProfile?.id
                    ? connection?.reciever?.firstName
                    : connection?.requester?.firstName
                }
                filterSelectedOptions
                onChange={handleSpeakerChange}
                renderOption={(props, connection, { selected }) => (
                  <li {...props}>
                    <Chip
                      avatar={
                        <Avatar
                          src={
                            connection?.requesterId === myProfile?.id
                              ? connection?.reciever?.profile?.avatar
                              : connection?.requester?.profile?.avatar
                          }
                          alt={
                            connection?.requesterId === myProfile?.id
                              ? connection?.reciever?.firstName
                              : connection?.requester?.firstName
                          }
                          height={24}
                          width={24}
                          style={{ marginRight: 8 }}
                        />
                      }
                      label={
                        connection?.requesterId === myProfile?.id
                          ? connection?.reciever?.firstName
                          : connection?.requester?.firstName
                      }
                      color={selected ? "primary" : "default"}
                    />
                  </li>
                )}
                renderInput={(params) => (
                  <TextField {...params} variant="outlined" fullWidth />
                )}
              />
              {/* <Autocomplete
                multiple
                id="autocomplete"
                freeSolo
                options={availableOptions}
                renderInput={(params) => (
                  <TextField {...params} variant="outlined" fullWidth />
                )}
              /> */}
            </Box>

            <Typography sx={{ mt: 3, fontSize: "22px" }}>
              Add connections to speak at the event.
            </Typography>

            <EventModal
              onOpen={isModalOpen}
              onClose={handleCloseModal}
              topic={formik.values.topic}
              setTopic={formik.setFieldValue}
              submit={formik.handleSubmit}
            />
          </Box>
        </Box>
      </Modal>
    </div>
  );
}
