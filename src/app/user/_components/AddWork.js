import Button from "@/app/_components/button/Button";
import { TextField, Typography, Autocomplete, Box, MenuItem, Select } from "@mui/material";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import dayjs from "dayjs";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import * as Yup from "yup";
import {
  updateExperience,
  updateUserProfile,
  searchCompanies,
} from "../../../../lib/redux/slices/userSlice/userThunk";
import styles from "../../createAccount/CreateAccount.module.css";

const AddWork = ({ workAdded, data }) => {
  const { id, companyName, jobTitle, jobType, startTime, endTime } = data;
  const dispatch = useDispatch();
  const [startDate, setStartDate] = useState(
    startTime ? dayjs(startTime, "MM/DD/YYYY") : dayjs()
  );
  const [endDate, setEndDate] = useState(
    endTime ? dayjs(endTime, "MM/DD/YYYY") : dayjs()
  );
  const [company, setCompany] = useState("");
  const [companiesList, setCompaniesList] = useState([]);
  const [enableButton, setEnableButton] = useState(true);
  const [currentlyWorking, setCurrentlyWorking] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (company !== "") {
          const response = await dispatch(searchCompanies(company)).unwrap();
          setCompaniesList(response);
        }
      } catch (error) {
        console.log("error occurred", error);
      }
    };

    const fetchCompaniesTimeout = setTimeout(() => {
      fetchData();
    }, 500);

    return () => clearTimeout(fetchCompaniesTimeout);
  }, [company, dispatch]);

  const formik = useFormik({
    initialValues: {
      companyName: companyName || "",
      jobTitle: jobTitle || "",
      jobType: jobType || "",
      startTime: "",
      endTime: "",
    },
    onSubmit: async (data) => {
      setEnableButton(false);
      const allWorkData = { ...data };
      if (currentlyWorking) {
        allWorkData.endTime = null;
      }
      if (id) {
        dispatch(updateExperience({ data: allWorkData, id }))
          .unwrap()
          .then(() => {
            workAdded();
            toast.success("Experience updated successfully");
          })
          .catch(() => {
            setEnableButton(true);
            toast.error("Failed to update experience");
          });
      } else {
        let workData;
        workData = {
          work_experience: [
            {
              jobType: allWorkData.jobType,
              workPlace_Type: "ONSITE",
              jobTitle: allWorkData.jobTitle,
              companyName: allWorkData.companyName,
              startTime: allWorkData.startTime,
              endTime: allWorkData.endTime,
            },
          ],
        };
        dispatch(updateUserProfile(workData))
          .unwrap()
          .then((res) => {
            toast.success("Work experience added successfully");
            workAdded();
          })
          .catch(() => {
            setEnableButton(true);
            toast.error("Failed to add work experience");
          });
      }
    },
    validationSchema: Yup.object({
      jobType: Yup.string().required("Job type is required"),
      jobTitle: Yup.string().required("Job title is required"),
      companyName: Yup.string().required("Company name is required"),
      startTime: Yup.date("Enter valid format")
        .required("Start Date is required")
        .max(Yup.ref("endTime"), "Start Date cannot be greater than End Date"),
      endTime: Yup.date("Enter valid format")
        .required("End Date is required")
        .min(Yup.ref("startTime"), "End Date cannot be less than Start Date"),
    }),
  });

  useEffect(() => {
    formik.setFieldValue("startTime", startDate?.format("MM/DD/YYYY"));
  }, [startDate]);

  useEffect(() => {
    formik.setFieldValue("endTime", endDate?.format("MM/DD/YYYY"));
  }, [endDate]);

  return (
    <>
      <Box>
        <Typography sx={{ fontSize: "16px", fontWeight: 500, mt: 2 }}>Company</Typography>
        <Autocomplete
          id="free-solo-demo"
          freeSolo
          options={
            companiesList?.map((companyItem) => companyItem?.name) || []
          }
          renderInput={(params) => (
            <TextField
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
              {...params}
              variant="outlined"
              value={formik.values.companyName}
              onChange={(event) => {
                setCompany(event.target.value);
                formik.setFieldValue("companyName", event.target.value);
              }}
            />
          )}
        />

        {formik.touched.companyName && formik.errors.companyName && (
          <Box className={styles.errorMessage}>
            *{formik.errors.companyName}
          </Box>
        )}
      </Box >

      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
        <Box sx={{ flex: 1, maxWidth: "350px" }}>
          <Typography>Job Title</Typography>
          <TextField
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
            variant="outlined"
            value={formik.values.jobTitle}
            onChange={(e) => formik.setFieldValue("jobTitle", e.target.value)}
            name="jobTitle"
          />
          {formik.touched.jobTitle && formik.errors.jobTitle && (
            <Box className={styles.errorMessage}>*{formik.errors.jobTitle}</Box>
          )}

        </Box>
        <Box sx={{ flex: 1, maxWidth: "350px" }}>
          <Typography sx={{ fontSize: "16px", fontWeight: 500 }}>
            Job Type
          </Typography>
          <Select
            value={formik.values.jobType}
            name="jobType"
            onChange={(e) => formik.setFieldValue("jobType", e.target.value)}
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
            displayEmpty
          >
            <MenuItem disabled value="">
            Select
            </MenuItem>
            <MenuItem value="FULLTIME">Full Time</MenuItem>
            <MenuItem value="PARTTIME">Part Time</MenuItem>
          </Select>
          {formik.touched.jobType && formik.errors.jobType && (
            <Box>*{formik.errors.jobType}</Box>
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
          <Typography sx={{ fontSize: "16px", fontWeight: 500 }}>End Date</Typography>
          {!currentlyWorking && (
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
          )}
          {formik.touched.endTime && formik.errors.endTime && (
            <Box className={styles.errorMessage}>*{formik.errors.endTime}</Box>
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
          <span style={{ marginLeft: "8px" }}>I am currently working in this role
</span>
        </label>
      </Box>
      <Box sx={{ mt: 2, display: "flex", float: "right", mb: 1 }}>
        <Button
          text={id ? "Update Experience" : "Save"}
          color="var(--text-primary-1)"
          disabled={!enableButton}
          backgroundColor="var(--bg-green-1)"
          type="submit"
          width="150px"
          onClick={formik.handleSubmit}
        />
      </Box>
    </>
  );
};

export default AddWork;
