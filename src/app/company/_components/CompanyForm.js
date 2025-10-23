"use client";
import DeleteIcon from "@mui/icons-material/Delete";
import FileUploadOutlinedIcon from "@mui/icons-material/FileUploadOutlined";
import {
  Box,
  Button,
  Card,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import Checkbox from "@mui/material/Checkbox";
import IconButton from "@mui/material/IconButton";

import { useFormik } from "formik";
// import Image from "next/image";
import NextImage from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import * as Yup from "yup";
import { createCompany } from "../../../../lib/redux/slices/userSlice/userThunk";
import arrowImage from "../../_assets/png/ep_back.png";
import styles from "../CompanyForm.module.css";

const label = { inputProps: { "aria-label": "Checkbox demo" } };

const CompanyForm = () => {
  const sizeOptions = [
    { id: 1, title: "1-10" },
    { id: 2, title: "10-50" },
    { id: 3, title: "50-100" },
    { id: 4, title: "100-500" },
    { id: 4, title: "500-1000" },
    { id: 4, title: "1000+" },
  ];

  const orgTypes = [
    { id: 1, title: "SERVICES_BASED" },
    { id: 1, title: "PRODUCTS_BASED" },
  ];

  const dispatch = useDispatch();
  const router = useRouter();
  const [enableButton, setEnableButton] = useState(true);

  const [selectedImage, setSelectedImage] = useState(null);
  const [agreed, setAgreed] = useState(true);
  const [fileState, setFile] = useState("");
  let formData = new FormData();

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setFile(file);
    if (file && (file.type === "image/jpeg" || file.type === "image/png")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.src = window.URL.createObjectURL(file);

        img.onload = () => {
          const width = img.width;
          const height = img.height;
          if (width === height) {
            setSelectedImage(e.target.result);

            formData.append("logo", file);
            formik.setFieldValue("logo", formData);
          } else {
            img.src = window.URL.revokeObjectURL(file);
            toast.error("select square image");
          }
        };
      };

      reader.readAsDataURL(file);
    } else {
      toast.error("Please select a JPEG or PNG image file.");
    }
  };
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      website: "",
      industry: "",
      organizationSize: "",
      organizationType: "",
      tagLine: "",
      logo: null,
    },
    onSubmit: async (data) => {
      setEnableButton(false);
      const formData = new FormData();
      formData.append("logo", fileState);
      formData.append("name", data.name);
      formData.append("website", data.website);
      formData.append("email", data.email);
      formData.append("industry", data.industry);
      formData.append("organizationType", data.organizationType);
      formData.append("tagLine", data.tagLine);
      formData.append("organizationSize", data.organizationSize);

      if (data.logo) {
        const res = await dispatch(createCompany(formData))
          .unwrap()
          .then(() => {
            router.push("/posted-company-jobs");
            toast.success("Company created successfully");
          })
          .catch(() => {
            setEnableButton(true);
          });
        console.log("Response is ", res);
      } else {
        setEnableButton(true);
        toast.error("Logo is required");
      }
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Company Name is required"),
      email: Yup.string().email().required("Email is required"),
      website: Yup.string().required("Website link is required"),
      industry: Yup.string().required("Industry is required"),
      organizationSize: Yup.string().required("Organization size is required"),
      organizationType: Yup.string().required("Organization type is required"),
      tagLine: Yup.string().required("Tagline is required"),
    }),
  });

  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          padding: "50px",
        }}
      >
        <Card
          sx={{
            width: "90%",
            height: "auto",
            flexshrink: 0,
            borderRadius: "34px",
            border: "1px solid #EFF0F6",
            boxshadow: "0px 5px 16px 0px",
            background: "#FAF8F8",
            marginTop: "40px",
          }}
        >
          <Box
            className={styles.maincard}
            sx={{ justifyContent: "center", p: 2 }}
          >
            <Box className={styles.card1}>
              <Typography
                sx={{
                  fontSize: "16px",
                  color: "color: #515151;",
                  marginBottom: "12px",
                  fontWeight: "500",
                  marginTop: "10px",
                }}
              >
                Name
              </Typography>
              <TextField
                className={styles.name}
                sx={{
                  background: "#FFF",
                }}
                id="outlined-basic"
                label="Company Name"
                value={formik.values.name}
                onBlur={formik.handleBlur}
                onChange={(e) => {
                  formik.setFieldValue("name", e.target.value);
                }}
                name="name"
              />
              {formik.touched.name && formik.errors.name && (
                <div style={{ color: "red", fontSize: "12px" }}>
                  {formik.errors.name}
                </div>
              )}

              <Typography
                sx={{
                  fontSize: "16px",
                  color: "color: #515151;",
                  marginBottom: "12px",
                  fontWeight: "500",
                  marginTop: "10px",
                }}
              >
                Email
              </Typography>

              <TextField
                className={styles.link}
                sx={{
                  background: "#FFF",
                }}
                id="outlined-basic"
                label="Enter Email"
                onBlur={formik.handleBlur}
                value={formik.values.email}
                onChange={(e) => {
                  formik.setFieldValue("email", e.target.value);
                }}
                name="email"
              />
              {formik.touched.email && formik.errors.email && (
                <div style={{ color: "red", fontSize: "12px" }}>
                  {formik.errors.email}
                </div>
              )}

              <Typography
                sx={{
                  fontSize: "16px",
                  color: "color: #515151;",
                  marginBottom: "12px",
                  fontWeight: "500",
                  marginTop: "10px",
                }}
              >
                Website
              </Typography>

              <TextField
                className={styles.website}
                sx={{
                  background: "#FFF",
                }}
                id="outlined-basic"
                label="Website Link"
                onBlur={formik.handleBlur}
                value={formik.values.website}
                onChange={(e) => {
                  formik.setFieldValue("website", e.target.value);
                }}
                name="website"
              />
              {formik.touched.website && formik.errors.website && (
                <div style={{ color: "red", fontSize: "12px" }}>
                  {formik.errors.website}
                </div>
              )}

              <Typography
                sx={{
                  fontSize: "16px",
                  color: "color: #515151;",
                  marginBottom: "12px",
                  fontWeight: "500",
                  marginTop: "10px",
                }}
              >
                Industry
              </Typography>

              <TextField
                className={styles.industry}
                sx={{
                  background: "#FFF",
                }}
                id="outlined-basic"
                label="Industry"
                onBlur={formik.handleBlur}
                value={formik.values.industry}
                onChange={(e) => {
                  formData.append("industry", e.target.value);
                  formik.setFieldValue("industry", e.target.value);
                }}
                name="industry"
              />
              {formik.touched.industry && formik.errors.industry && (
                <div style={{ color: "red", fontSize: "12px" }}>
                  {formik.errors.industry}
                </div>
              )}

              <Box
                sx={{
                  width: "706px",
                  color: "#515151",
                  fontfamily: "Poppins",
                  fontSize: "17px",
                  fontWeight: 500,
                  display: "flex",
                }}
              >
                <Checkbox
                  classsName={styles.checkboxes}
                  {...label}
                  defaultChecked={agreed}
                  onChange={() => setAgreed(!agreed)}
                />
                <Typography className={styles.verify} sx={{ pt: 3 }}>
                  I verify that I am an authorized representative of this
                  organization and have the right to act on its behalf in the
                  creation and management of this page. The organization and I
                  agree to the additional terms for Pages.
                </Typography>
              </Box>
            </Box>

            <Box className={styles.card2}>
              <Typography
                sx={{
                  fontSize: "16px",
                  color: "color: #515151;",
                  marginBottom: "12px",
                  fontWeight: "500",
                  marginTop: "10px",
                }}
              >
                Organization size
              </Typography>

              <FormControl fullWidth variant="outlined">
                <InputLabel>Workplace Type</InputLabel>
                <Select
                  label="Organization size"
                  variant="outlined"
                  value={formik.values.organizationSize}
                  onChange={(e) => {
                    formik.setFieldValue("organizationSize", e.target.value);
                  }}
                  name="organizationSize"
                >
                  {sizeOptions.map((obj) => (
                    <MenuItem key={obj.id} value={obj.title}>
                      {obj.title}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              {formik.touched.organizationSize &&
                formik.errors.organizationSize && (
                  <div style={{ color: "red", fontSize: "12px" }}>
                    {formik.errors.organizationSize}
                  </div>
                )}

              <Typography
                sx={{
                  fontSize: "16px",
                  color: "color: #515151;",
                  marginBottom: "12px",
                  fontWeight: "500",
                  marginTop: "10px",
                }}
              >
                Organization type
              </Typography>

              <FormControl fullWidth variant="outlined">
                <InputLabel>Organization type</InputLabel>
                <Select
                  label="Organization type"
                  variant="outlined"
                  value={formik.values.organizationType}
                  onChange={(e) => {
                    formik.setFieldValue("organizationType", e.target.value);
                  }}
                  name="organizationType"
                >
                  {orgTypes.map((obj) => (
                    <MenuItem key={obj.id} value={obj.title}>
                      {obj.title}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              {formik.touched.organizationType &&
                formik.errors.organizationType && (
                  <div style={{ color: "red", fontSize: "12px" }}>
                    {formik.errors.organizationType}
                  </div>
                )}

              <Box sx={{ display: "flex" }}>
                <Typography
                  sx={{
                    pt: 9,
                    color: "#515151",
                    fontfamily: "Poppins",
                    fontSize: "16px",
                    fontWeight: 700,
                  }}
                >
                  Logo
                </Typography>
                {selectedImage && (
                  <Box sx={{ pt: 8 }}>
                    <IconButton onClick={() => setSelectedImage(null)}>
                      <DeleteIcon color="error" sx={{ fontSize: 30 }} />
                    </IconButton>
                  </Box>
                )}
              </Box>

              <Box
                className={styles.upload}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  border: "none",
                }}
              >
                <Box
                  sx={{
                    width: "200px",
                    height: "200px",
                    // borderRadius: "30px",
                    border: "1px solid #C2C2C2",
                    background: "#FFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {selectedImage ? (
                    <div style={{ position: "relative" }}>
                      <NextImage
                        src={selectedImage}
                        alt="Selected Preview"
                        width={200} // set width and height according to your preference
                        height={200}
                      />
                    </div>
                  ) : (
                    <label htmlFor="file-upload">
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          color: "rgba(0, 0, 0, 0.21)",
                          fontSize: "18px",
                          fontWeight: 500,
                          cursor: "pointer",
                        }}
                      >
                        {" "}
                        <FileUploadOutlinedIcon
                          style={{ fontSize: 38, paddingRight: 1 }}
                        />{" "}
                        Choose file
                      </div>
                      <Typography
                        style={{
                          color: "rgba(0, 0, 0, 0.21)",
                          fontSize: "10.925px",
                          fontWeight: 500,
                          paddingLeft: 4,
                          cursor: "pointer",
                        }}
                      >
                        Upload only square image
                      </Typography>
                      <input
                        accept=".jpg, .jpeg, .png"
                        id="file-upload"
                        type="file"
                        onChange={handleFileChange}
                        style={{ display: "none" }}
                      />
                    </label>
                  )}
                </Box>
              </Box>

              <Typography
                sx={{
                  fontSize: "16px",
                  color: "color: #515151;",
                  marginBottom: "12px",
                  fontWeight: "500",
                  marginTop: "10px",
                }}
              >
                Tagline
              </Typography>
              <TextField
                className={styles.name}
                sx={{
                  background: "#FFF",
                }}
                id="outlined-basic"
                label="Tagline"
                value={formik.values.tagLine}
                onBlur={formik.handleBlur}
                onChange={(e) => {
                  formik.setFieldValue("tagLine", e.target.value);
                }}
                name="tagLine"
              />
              {formik.touched.tagLine && formik.errors.tagLine && (
                <div style={{ color: "red", fontSize: "12px" }}>
                  {formik.errors.tagLine}
                </div>
              )}

              <Box
                sx={{
                  color: "#515151",
                  fontfamily: "Poppins",
                  pt: 2,
                }}
              >
                <Typography className={styles.end} sx={{ fontSize: "16px" }}>
                  {" "}
                  Use your tagLine to briefly describe what your organization
                  does.This can be changed later.
                </Typography>
                <Typography className={styles.end1} sx={{ fontSize: "16px" }}>
                  0/120120 maximum characters allowed.
                </Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "flex-end", pt: 3 }}>
                <Button
                  sx={{
                    display: "flex",
                    width: "192px",
                    height: "57px",
                    borderRadius: "8px",
                    background: "#016C36",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    color: "#FFFDFD",
                    fontfamily: "Poppins",
                    fontsize: "18px",
                    marginBottom: "20px",
                  }}
                  variant="contained"
                  disabled={!agreed || !enableButton}
                  color="primary"
                  size="large"
                  type="submit"
                  className={styles.button}
                  onClick={formik.handleSubmit}
                >
                  Create Company
                </Button>
              </Box>
            </Box>
          </Box>
        </Card>
      </Box>
    </>
  );
};

export default CompanyForm;
