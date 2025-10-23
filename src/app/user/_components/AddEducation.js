import Button from "@/app/_components/button/Button";
import { TextField, Typography, Box } from "@mui/material";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import dayjs from "dayjs";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import * as Yup from "yup";
import {
  updateEducation,
  updateUserProfile,
} from "../../../../lib/redux/slices/userSlice/userThunk";
import styles from "../../createAccount/CreateAccount.module.css";

const AddEducation = ({ educationAdded, data }) => {
  const { id, degree, institute, startTime, endTime } = data;
  const [startDate, setStartDate] = useState(
    startTime ? dayjs(startTime, "MM/DD/YYYY") : dayjs()
  );
  const [endDate, setEndDate] = useState(
    endTime ? dayjs(endTime, "MM/DD/YYYY") : dayjs()
  );
  const [enableButton, setEnableButton] = useState(true);
  const [currentlyWorking, setCurrentlyWorking] = useState(false);

  useEffect(() => {
    formik.setFieldValue("startTime", startDate?.format("MM/DD/YYYY"));
  }, [startDate]);

  useEffect(() => {
    formik.setFieldValue("endTime", endDate?.format("MM/DD/YYYY"));
  }, [endDate]);
  const dispatch = useDispatch();
  const formik = useFormik({
    initialValues: {
      institute: institute || "",
      degree: degree || "",
      startTime: "",
      endTime: "",
    },
    onSubmit: async (data) => {
      setEnableButton(false);
      const allEduData = { ...data };
      if (currentlyWorking) {
        allEduData.endTime = null;
      }
      if (id) {
        dispatch(updateEducation({ data: allEduData, id }))
          .unwrap()
          .then(() => {
            toast.success("Education updated successfully");
            educationAdded();
          })
          .catch(() => {
            setEnableButton(true);
            toast.error("Failed to update education");
          });
      } else {
        let eduData;

        eduData = {
          education: [
            {
              degree: allEduData.degree,
              endTime: allEduData.endTime,
              institute: allEduData.institute,
              startTime: allEduData.startTime,
            },
          ],
        };
        dispatch(updateUserProfile(eduData))
          .unwrap()
          .then((res) => {
            toast.success("Education added successfully");
            educationAdded();
          })
          .catch(() => {
            setEnableButton(true);
            toast.error("Failed to add education");
          });
      }
    },
    validationSchema: Yup.object({
      institute: Yup.string().required("Institute name is required"),
      degree: Yup.string().required("Degree name is required"),
      startTime: Yup.date("Enter valid format")
        .required("Start Date is required")
        .max(Yup.ref("endTime"), "Start Date cannot be greater than End Date"),
      endTime: Yup.date("Enter valid format")
        .required("End Date is required")
        .min(Yup.ref("startTime"), "End Date cannot be less than Start Date"),
    }),
  });

  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
        <Box sx={{ flex: 1, maxWidth: "350px" }}>
          <Typography sx={{ fontSize: "16px", fontWeight: 500 }}>Institute</Typography>
          <TextField
            variant="outlined"
            value={formik.values.institute}
            onChange={(e) => formik.setFieldValue("institute", e.target.value)}
            name="institute"
            sx={{
              mt: 1,
              width: "100%",
              border: "1px solid rgba(38, 39, 41, 0.1)",
              backgroundColor: "white",
              borderRadius: "14px",
              "& .MuiOutlinedInput-notchedOutline": {
                border: "unset",
              },
            }}
          />
          {formik.touched.institute && formik.errors.institute && (
            <Box className={styles.errorMessage}>*{formik.errors.institute}</Box>
          )}
        </Box>

        <Box sx={{ flex: 1, maxWidth: "350px" }}>
          <Typography sx={{ fontSize: "16px", fontWeight: 500 }}>Degree</Typography>
          <TextField
            variant="outlined"
            value={formik.values.degree}
            onChange={(e) => formik.setFieldValue("degree", e.target.value)}
            name="degree"
            sx={{
              mt: 1,
              width: "100%",
              border: "1px solid rgba(38, 39, 41, 0.1)",
              backgroundColor: "white",
              borderRadius: "14px",
              "& .MuiOutlinedInput-notchedOutline": {
                border: "unset",
              },
            }}
          />
          {formik.touched.degree && formik.errors.degree && (
            <Box className={styles.errorMessage}>*{formik.errors.degree}</Box>
          )}
        </Box>
      </Box>

      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
        <Box sx={{ flex: 1, maxWidth: "350px" }}>
          <Typography sx={{ fontSize: "16px", fontWeight: 500 }}>Start Date</Typography>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              placeholder="Start Time"
              value={startDate}
              onChange={(newValue) => setStartDate(newValue)}
              sx={{
                mt: 1,
                width: "100%",
                border: "1px solid rgba(38, 39, 41, 0.1)",
                backgroundColor: "white",
                borderRadius: "14px",
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "unset",
                },
              }}
            />
          </LocalizationProvider>
          {formik.touched.startTime && formik.errors.startTime && (
            <Box className={styles.errorMessage}>*{formik.errors.startTime}</Box>
          )}
        </Box>

        <Box sx={{ flex: 1, maxWidth: "350px" }}>
          {!currentlyWorking && (
            <>
              <Typography sx={{ fontSize: "16px", fontWeight: 500 }}>End Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  placeholder="End Time"
                  value={endDate}
                  onChange={(newValue) => setEndDate(newValue)}
                  sx={{
                    mt: 1,
                    width: "100%",
                    border: "1px solid rgba(38, 39, 41, 0.1)",
                    backgroundColor: "white",
                    borderRadius: "14px",
                    "& .MuiOutlinedInput-notchedOutline": {
                      border: "unset",
                    },
                  }}
                />
              </LocalizationProvider>
              {formik.touched.endTime && formik.errors.endTime && (
                <Box className={styles.errorMessage}>*{formik.errors.endTime}</Box>
              )}
            </>
          )}
        </Box>
      </Box>

      <Box sx={{ mt: 4 }}>
        <label>
          <input
            type="checkbox"
            checked={currentlyWorking}
            onChange={(e) => {
              const isChecked = e.target.checked;
              setCurrentlyWorking(e.target.checked);
              e.target.checked && setEndDate(dayjs());
            }}
          />
          <span style={{ marginLeft: "8px" }}>Currently studying?</span>
        </label>
      </Box>
      <Box sx = {{mt : 2, display : "flex", float : "right", mb: 1}}>
        <Button
          text={id ? "Update Education" : "Save"}
          disabled={!enableButton}
          color="var(--text-primary-1)"
          backgroundColor="var(--bg-green-1)"
          width="150px"
          onClick={formik.handleSubmit}
        />
      </Box>
    </>
  );
};

export default AddEducation;
