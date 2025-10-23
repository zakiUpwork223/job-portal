"use client";
import {
  Button,
  Container,
  Divider,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { Box } from "@mui/system";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import * as Yup from "yup";
import {
  createJob,
  getCompanies,
} from "../../../../lib/redux/slices/userSlice/userThunk";
import styles from "../JobPost.module.css";

const JobPostForm = () => {
  const jobTypes = [
    { id: 1, title: "Full Time" },
    { id: 2, title: "Hourly" },
  ];
  const WorkplaceTypes = [
    { id: 1, title: "On Site" },
    { id: 1, title: "Remote" },
  ];
  const allSkills = ["React", "Next", "UI", "QA", "SQL", "Project Management"];
  const statuses = [
    { id: 1, title: "ACTIVE" },
    { id: 1, title: "INACTIVE" },
    { id: 1, title: "PENDING" },
    { id: 1, title: "ONHOLD" },
    { id: 1, title: "COMPLETED" },
  ];

  const dispatch = useDispatch();
  const router = useRouter();

  const [companies, setCompanies] = useState();
  const [enableButton, setEnableButton] = useState(true);

  useEffect(() => {
    dispatch(getCompanies()).then((res) => {
      setCompanies(res.payload);
    });
  }, [dispatch]);

  const formik = useFormik({
    initialValues: {
      jobTitle: "",
      companyId: "",
      jobType: "",
      workplaceType: "",
      endTime: "",
      location: "",
      skills: [],
      payRate: "",
      minExperience: "",
      maxExperience: "",
      description: "",
      jobStatus: "ACTIVE",
    },
    onSubmit: async (data) => {
      setEnableButton(false);
      dispatch(
        createJob({
          ...data,
        })
      )
        .unwrap()
        .then(() => {
          router.push("/posted-company-jobs");
          toast.success("Job posted successfully");
        })
        .catch(() => {
          setEnableButton(true);
          toast.error("Failed to post job");
        });
    },
    validationSchema: Yup.object({
      jobTitle: Yup.string().required("Job title is required"),
      jobStatus: Yup.string().required("Status is required"),
      companyId: Yup.string().required("Company name is required"),
      jobType: Yup.string().required("Job type is required"),
      workplaceType: Yup.string().required("Workplace type is required"),
      endTime: Yup.date()
        .required("End time is required")
        .min(new Date(), "End time must be in the future"),
      location: Yup.string().required("Location is required"),
      skills: Yup.array()
        .of(Yup.string())
        .min(1, "At least one skill is required")
        .required("At least one skill is required"),
      payRate: Yup.number()
        .typeError("Pay rate must be a number")
        .required("Pay rate is required")
        .positive("Pay rate must be a positive number"),
      minExperience: Yup.number()
        .typeError("Minimum experience must be a number")
        .required("Minimum experience is required")
        .positive("Minimum experience must be a positive number"),
      maxExperience: Yup.number()
        .typeError("Maximum experience must be a number")
        .required("Maximum experience is required")
        .positive("Maximum experience must be a positive number")
        .moreThan(
          Yup.ref("minExperience"),
          "Maximum experience must be greater than minimum experience"
        ),
      description: Yup.string().required("Description is required"),
    }),
  });
  return (
    <>
      <Container
        sx={{ marginTop: "80px" }}
        maxWidth="xl"
        className={styles.container}
      >
        <Box className={styles.formContainer}>
          <Typography
            sx={{
              fontWeight: "700",
            }}
            variant="h4"
            gutterBottom
          >
            Post a job now
          </Typography>
          <Divider sx={{ width: "45%" }} />
          <Grid sx={{ marginTop: "20px" }} container spacing={2}>
            <Grid item xs={6}>
              <Typography
                sx={{
                  fontSize: "16px",
                  color: "color: #515151;",
                  marginBottom: "12px",
                  fontWeight: "500",
                }}
              >
                Job Title
              </Typography>
              <TextField
                fullWidth
                label="Job Title"
                variant="outlined"
                value={formik.values.jobTitle}
                onChange={(e) =>
                  formik.setFieldValue("jobTitle", e.target.value)
                }
                name="jobTitle"
              />
              {formik.touched.jobTitle && formik.errors.jobTitle && (
                <div style={{ color: "red", fontSize: "12px" }}>
                  {formik.errors.jobTitle}
                </div>
              )}
            </Grid>
            <Grid item xs={3}>
              <Typography
                sx={{
                  fontSize: "16px",
                  color: "color: #515151;",
                  marginBottom: "12px",
                  fontWeight: "500",
                }}
              >
                Min. Experience
              </Typography>
              <TextField
                fullWidth
                label="Min. Experience"
                variant="outlined"
                value={formik.values.minExperience}
                onChange={(e) =>
                  formik.setFieldValue("minExperience", e.target.value)
                }
                name="minExperience"
              />
              {formik.touched.minExperience && formik.errors.minExperience && (
                <div style={{ color: "red", fontSize: "12px" }}>
                  {formik.errors.minExperience}
                </div>
              )}
            </Grid>
            <Grid item xs={3}>
              <Typography
                sx={{
                  fontSize: "16px",
                  color: "color: #515151;",
                  marginBottom: "12px",
                  fontWeight: "500",
                }}
              >
                Max Experience
              </Typography>
              <TextField
                fullWidth
                label="Max Experience"
                variant="outlined"
                value={formik.values.maxExperience}
                onChange={(e) =>
                  formik.setFieldValue("maxExperience", e.target.value)
                }
                name="maxExperience"
              />
              {formik.touched.maxExperience && formik.errors.maxExperience && (
                <div style={{ color: "red", fontSize: "12px" }}>
                  {formik.errors.maxExperience}
                </div>
              )}
            </Grid>
            <Grid item xs={6}>
              <Typography
                sx={{
                  fontSize: "16px",
                  color: "color: #515151;",
                  marginBottom: "12px",
                  fontWeight: "500",
                }}
              >
                Company Name
              </Typography>
              <FormControl fullWidth variant="outlined">
                <InputLabel>Company Name</InputLabel>
                <Select
                  label="Company Name"
                  variant="outlined"
                  value={formik.values.companyId}
                  onChange={(e) => {
                    formik.setFieldValue("companyId", e.target.value);
                  }}
                  name="companyId"
                >
                  {companies?.map((obj) => (
                    <MenuItem key={obj.id} value={obj.id}>
                      {obj.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              {formik.touched.companyId && formik.errors.companyId && (
                <div style={{ color: "red", fontSize: "12px" }}>
                  {formik.errors.companyId}
                </div>
              )}
            </Grid>
            <Grid item xs={6}>
              <Typography
                sx={{
                  fontSize: "16px",
                  color: "color: #515151;",
                  marginBottom: "12px",
                  fontWeight: "500",
                }}
              >
                Skills
              </Typography>
              <FormControl fullWidth variant="outlined">
                <InputLabel>Skills</InputLabel>
                <Select
                  label="Skills"
                  variant="outlined"
                  value={formik.values.skills}
                  onChange={(e) => {
                    formik.setFieldValue("skills", e.target.value);
                  }}
                  name="skills"
                  multiple={true}
                >
                  {allSkills.map((obj) => (
                    <MenuItem key={obj} value={obj}>
                      {obj}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              {formik.touched.skills && formik.errors.skills && (
                <div style={{ color: "red", fontSize: "12px" }}>
                  {formik.errors.skills}
                </div>
              )}
            </Grid>
            <Grid item xs={6}>
              <Typography
                sx={{
                  fontSize: "16px",
                  color: "color: #515151;",
                  marginBottom: "12px",
                  fontWeight: "500",
                }}
              >
                Workplace Type
              </Typography>
              <FormControl fullWidth variant="outlined">
                <InputLabel>Workplace Type</InputLabel>
                <Select
                  label="Workplace Type"
                  variant="outlined"
                  value={formik.values.workplaceType}
                  onChange={(e) => {
                    formik.setFieldValue("workplaceType", e.target.value);
                  }}
                  name="workplaceType"
                >
                  {WorkplaceTypes.map((obj) => (
                    <MenuItem key={obj.id} value={obj.title}>
                      {obj.title}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              {formik.touched.workplaceType && formik.errors.workplaceType && (
                <div style={{ color: "red", fontSize: "12px" }}>
                  {formik.errors.workplaceType}
                </div>
              )}
            </Grid>
            <Grid item xs={6}>
              <Typography
                sx={{
                  fontSize: "16px",
                  color: "color: #515151;",
                  marginBottom: "12px",
                  fontWeight: "500",
                }}
              >
                Pay Rate
              </Typography>
              <TextField
                fullWidth
                label="Pay Rate"
                variant="outlined"
                value={formik.values.payRate}
                onChange={(e) =>
                  formik.setFieldValue("payRate", e.target.value)
                }
                name="payRate"
              />
              {formik.touched.payRate && formik.errors.payRate && (
                <div style={{ color: "red", fontSize: "12px" }}>
                  {formik.errors.payRate}
                </div>
              )}
            </Grid>
            <Grid item xs={6}>
              <Typography
                sx={{
                  fontSize: "16px",
                  color: "color: #515151;",
                  marginBottom: "12px",
                  fontWeight: "500",
                }}
              >
                Job Location
              </Typography>
              <TextField
                fullWidth
                label="Job Location"
                variant="outlined"
                value={formik.values.location}
                onChange={(e) =>
                  formik.setFieldValue("location", e.target.value)
                }
                name="location"
              />
              {formik.touched.location && formik.errors.location && (
                <div style={{ color: "red", fontSize: "12px" }}>
                  {formik.errors.location}
                </div>
              )}
            </Grid>
            <Grid item xs={6}>
              <Typography
                sx={{
                  fontSize: "16px",
                  color: "color: #515151;",
                  marginBottom: "12px",
                  fontWeight: "500",
                }}
              >
                End Time
              </Typography>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  label="End Time"
                  value={formik.values.endTime}
                  onChange={(newValue) => {
                    const formattedDate = newValue.format("MM/DD/YYYY");
                    const dateObject = new Date(formattedDate);
                    formik.setFieldValue("endTime", dateObject);
                  }}
                  name="endTime"
                  sx={{
                    width: "100%",
                  }}
                />
              </LocalizationProvider>
              {formik.touched.endTime && formik.errors.endTime && (
                <div style={{ color: "red", fontSize: "12px" }}>
                  {formik.errors.endTime}
                </div>
              )}
            </Grid>
            <Grid item xs={6}>
              <Typography
                sx={{
                  fontSize: "16px",
                  color: "color: #515151;",
                  marginBottom: "12px",
                  fontWeight: "500",
                }}
              >
                Job Type
              </Typography>
              <FormControl fullWidth variant="outlined">
                <InputLabel>Job Type</InputLabel>
                <Select
                  label="Job Type"
                  variant="outlined"
                  value={formik.values.jobType}
                  onChange={(e) => {
                    console.log("eee", e);
                    formik.setFieldValue("jobType", e.target.value);
                  }}
                  name="jobType"
                >
                  {jobTypes.map((jobType) => (
                    <MenuItem key={jobType.id} value={jobType.title}>
                      {jobType.title}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              {formik.touched.jobType && formik.errors.jobType && (
                <div style={{ color: "red", fontSize: "12px" }}>
                  {formik.errors.jobType}
                </div>
              )}
            </Grid>
            <Grid item xs={6}>
              <Typography
                sx={{
                  fontSize: "16px",
                  color: "color: #515151;",
                  marginBottom: "12px",
                  fontWeight: "500",
                }}
              >
                Description
              </Typography>
              <TextField
                fullWidth
                label="Description"
                variant="outlined"
                value={formik.values.description}
                onChange={(e) =>
                  formik.setFieldValue("description", e.target.value)
                }
                name="description"
              />
              {formik.touched.description && formik.errors.description && (
                <div style={{ color: "red", fontSize: "12px" }}>
                  {formik.errors.description}
                </div>
              )}
            </Grid>
            <Grid item xs={6}>
              <Typography
                sx={{
                  fontSize: "16px",
                  color: "color: #515151;",
                  marginBottom: "12px",
                  fontWeight: "500",
                }}
              >
                Job Status
              </Typography>
              <FormControl fullWidth variant="outlined">
                <InputLabel>Job Status</InputLabel>
                <Select
                  label="Job Status"
                  variant="outlined"
                  value={formik.values.jobStatus}
                  onChange={(e) => {
                    formik.setFieldValue("jobStatus", e.target.value);
                  }}
                  disabled={true}
                  name="jobStatus"
                >
                  {statuses.map((jobStatus) => (
                    <MenuItem key={jobStatus.id} value={jobStatus.title}>
                      {jobStatus.title}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              {formik.touched.jobStatus && formik.errors.jobStatus && (
                <div style={{ color: "red", fontSize: "12px" }}>
                  {formik.errors.jobStatus}
                </div>
              )}
            </Grid>
          </Grid>
          <Grid container justifyContent="flex-end">
            <Button
              variant="contained"
              disabled={!enableButton}
              color="primary"
              size="large"
              type="submit"
              sx={{
                backgroundColor: "#016C36",
                mt: 2,
              }}
              onClick={formik.handleSubmit}
            >
              Post Now
            </Button>
          </Grid>
        </Box>
      </Container>
    </>
  );
};

export default JobPostForm;
