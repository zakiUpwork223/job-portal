/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";
import {
  Typography,
  Box,
  TextField,
  MenuItem,
} from "@mui/material";
import Image from "next/image";
import { useState, useEffect } from "react";
import CloseIcon from "@mui/icons-material/Close";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import dayjs from "dayjs";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useFormik } from "formik";
import { updateEvent } from "../../../../lib/redux/slices/userSlice/userThunk";
import { TimePicker } from "@mui/x-date-pickers";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import TimezoneSelect from "react-timezone-select";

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

const EditEventModal = ({openModal, handleModalClose, eventData }) => {
    const dispatch = useDispatch();
    const myProfile = useSelector((state) => state.user.userProfile);

  
    const [selectedFile, setSelectedFile] = useState(eventData?.logo);
    const [timezones, setTimezones] = useState([]);
    const [selectedTimezone, setSelectedTimezone] = useState(
      Intl.DateTimeFormat().resolvedOptions().timeZone
    );
    const [startDate, setStartDate] = useState(dayjs(eventData?.startDate, 'MM/DD/YYYY'));
    const [endDate, setEndDate] = useState(dayjs(eventData?.endDate, 'MM/DD/YYYY'));
    const [startTime, setStartTime] = useState(dayjs(eventData?.startTime, 'h:mm A'));
    const [endTime, setEndTime] = useState(dayjs(eventData?.endTime, 'h:mm A'));
  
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
  
  
    const handleFileChange = (event) => {
      const file = event.target.files[0];
      setSelectedFile(file);
    };
    const theme = useTheme();
    const isSmallScreen = useMediaQuery(theme.breakpoints.down("lg"));
  
  
    const pathname = usePathname();
  
    const formik = useFormik({
      initialValues: {
        title: eventData?.title,
        eventType: eventData?.eventType,
        startTime: "",
        endTime: "",
        startDate: "",
        endDate:"",
        description: eventData?.description,
        topic: eventData?.topic,
        logo: null,
        speakers: [],
      },
      onSubmit: async (data) => {
          const formData = new FormData();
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
          formData.append("speakers", JSON.stringify([myProfile.id]));
          const payload ={id:eventData?.id , formData:formData }
          dispatch(updateEvent(payload))
            .unwrap()
            .then((res) => {
              toast.success("Event updated successfully.");
              handleModalClose();
              window.location.reload()
            //   formik.resetForm();
            //   handleCloseModal();
            //   handleClose();
            //   reloadPage();
            })
            .catch(() => {
              toast.error("Failed to update event.");
            });
        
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
        <Modal
        open={openModal}
        onClose={handleModalClose}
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
              onClick={() => handleModalClose()}
            />
          </Box>
          <Typography sx={{ ml: "10px", fontSize: "24px" }}>
            Edit Event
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
                      value={endTime}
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
              <Typography>Topic</Typography>
              <TextField
                type="text"
                variant="outlined"
                fullWidth
                sx={{
                  mt: 1,
                  width: "100%",
                  border: "1px solid #016B36",
                  backgroundColor: "white",
                  borderRadius: "20px",
                  "& .MuiOutlinedInput-notchedOutline": {
                    border: "unset",
                  },
                }}
                value={formik.values.topic}
                onChange={(event) => {
                  formik.setFieldValue("topic", event.target.value);
                }}
              />
            </Box>

            <Button
        sx={{
          width: "60px",
          mt: 5,
          display: "flex",
          float: "right",
          width: "120px",
          height: "50px",
          fontSize: "20px",
          backgroundColor: "#016C36",
          color: "#FFFDFD",
          borderRadius: "12px",
          textTransform: "none",
          "&:first-letter": {
            textTransform: "uppercase",
          },
          "&:hover": {
            backgroundColor: "#016C36",
          },
        }}
        type="submit"  
        onClick={formik.handleSubmit}    >
        Update
      </Button>

          </Box>
        </Box>
      </Modal>
    )
}

export default EditEventModal