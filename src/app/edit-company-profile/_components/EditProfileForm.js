"use client";
import React, { useState, useEffect } from "react";
import {
  Box,
  Card,
  Divider,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
  Button,
  MenuItem,
} from "@mui/material";
import { useSelector } from "react-redux";
import { makeStyles } from "@mui/styles";
import { useDispatch } from "react-redux";
import { updateCompany } from "../../../../lib/redux/slices/userSlice/userThunk";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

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
  { id: 2, title: "PRODUCTS_BASED" },
];

const useStyles = makeStyles((theme) => ({
  container: {
    width: "1045px",
    height: "auto",
    border: "1px",
    backgroundColor: "#f5f5f5",
    borderRadius: "5px",
    boxShadow: "0px 0px 5px rgba(0, 0, 0, 0.2)",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  textField: {
    width: "329px",
    height: "71px",
    borderRadius: "50px",
  },
  horLine: {
    height: "1px",
    width: "100%",
    background: "#E7E7E7",
  },
}));

const EditProfileForm = ({ companyData }) => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const router = useRouter();
  const [formData, setFormData] = useState();
  const loadingStatus = useSelector((state) => state.user.loading);

  const handleSaveChanges = () => {
    dispatch(updateCompany({ id: companyData.id, formData: formData }))
      .unwrap()
      .then(() => {
        router.push("/company-homepage");
        toast.success("Changes saved successfully");
      })
      .catch(() => {
        toast.error("Failed to save changes");
      });
  };

  useEffect(() => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      name: companyData.name,
      email: companyData.email,
      website: companyData.website,
      industry: companyData.industry,
      organizationSize: companyData.organizationSize,
      organizationType: companyData.organizationType,
      tagLine: companyData.tagLine,
    }));
  }, [companyData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let obj = {
      ...formData,
      [name]: value,
    };
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  return (
    <Card sx={{ padding: "20px", borderRadius: "20px" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "20px",
          marginBottom: "40px",
        }}
      >
        <Box>
          {" "}
          <Typography sx={{ fontSize: "24px", fontWeight: 600 }}>
            Edit Company Profile
          </Typography>
        </Box>
        <Box sx={{ display: "flex", gap: 3 }}>
          {/* <Box>
            <Button
              sx={{
                width: "145px",
                height: "50px",
                backgroundColor: "#F4F4F4",
                color: "#9F9F9F",
                borderRadius: "15px",
                textTransform: "none",
                "&:first-letter": {
                  textTransform: "uppercase",
                },
              }}
            >
              Cancel
            </Button>
          </Box> */}
          <Box>
            <Button
              sx={{
                width: "145px",
                height: "50px",
                backgroundColor: "#016C36",
                color: "#FFFDFD",
                borderRadius: "15px",
                border: "1px solid #016C36",
                textTransform: "none",
                "&:hover": {
                  backgroundColor: "#015326",
                },
                "&:active": {
                  backgroundColor: "#003D1D",
                },
              }}
              onClick={handleSaveChanges}
              disabled={loadingStatus}
            >
              {loadingStatus ? "Saving..." : "Save Changes"}
            </Button>
          </Box>
        </Box>
      </Box>
      <form className={classes.form}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <Box
            display={"flex"}
            gap={"31px"}
            width={"100%"}
            alignItems={"center"}
          >
            <Typography
              variant="h6"
              sx={{ width: "121px", fontSize: "18px", fontWeight: "600" }}
            >
              GENERALS
            </Typography>
            <div className={classes.horLine}></div>
          </Box>

          <Divider sx={{ marginTop: "25px" }} flex={1} />
        </div>

        <Box display={"flex"} gap={"29px"}>
          <Box sx={{ marginTop: "30px", width: "300px" }}>
            <Typography
              sx={{
                fontSize: "16px",
                color: "#515151",
                marginBottom: "12px",
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
              }}
            >
              Company Name
            </Typography>
            <TextField
              sx={{
                backgroundColor: "#FBFBFB",
                width: "100%",
                border: "1px solid #C2C2C2",
                borderRadius: "20px",
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "unset",
                },
              }}
              placeholder="Company"
              name="name"
              onChange={handleChange}
              value={formData?.name}
            />
          </Box>

          <Box sx={{ marginTop: "30px", width: "300px" }}>
            <Typography
              sx={{
                fontSize: "16px",
                color: "#515151",
                marginBottom: "12px",
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
              }}
            >
              Industry
            </Typography>

            <TextField
              placeholder="Industry"
              variant="outlined"
              sx={{
                backgroundColor: "#FBFBFB",
                width: "100%",
                border: "1px solid #C2C2C2",
                borderRadius: "20px",
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "unset",
                },
              }}
              name="industry"
              onChange={handleChange}
              value={formData?.industry}
            ></TextField>
          </Box>
        </Box>
        <Box display={"flex"} gap={"29px"} marginBottom={"40px"}>
          <Box sx={{ marginTop: "30px", width: "300px" }}>
            <Typography
              sx={{
                fontSize: "16px",
                color: "color: #515151;",
                marginBottom: "12px",
                fontWeight: "500",
              }}
            >
              Website Link
            </Typography>
            <TextField
              fullWidth
              sx={{
                backgroundColor: "#FBFBFB",
                width: "100%",
                border: "1px solid #C2C2C2",
                borderRadius: "20px",
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "unset",
                },
              }}
              placeholder="http://www.google.com"
              name="website"
              onChange={handleChange}
              value={formData?.website}
              variant="outlined"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton edge="end"></IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Box>
          <Box sx={{ marginTop: "30px", width: "300px" }}>
            <Typography
              sx={{
                fontSize: "16px",
                color: "color: #515151;",
                marginBottom: "12px",
                fontWeight: "500",
              }}
            >
              Organization Type
            </Typography>
            <TextField
              select
              variant="outlined"
              placeholder="SERVICES_BASED"
              name="organizationType"
              value={formData?.organizationType || ""}
              defaultValue={formData?.organizationType || ""}
              onChange={handleChange}
              sx={{
                backgroundColor: "#FBFBFB",
                width: "100%",
                border: "1px solid #C2C2C2",
                borderRadius: "20px",
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "unset",
                },
              }}
            >
              {orgTypes.map((item) => (
                <MenuItem key={item.id} value={item.title}>
                  {item.title}
                </MenuItem>
              ))}
            </TextField>
          </Box>
          <Box sx={{ marginTop: "30px", width: "300px" }}>
            <Typography
              sx={{
                fontSize: "16px",
                color: "color: #515151;",
                marginBottom: "12px",
                fontWeight: "500",
              }}
            >
              Organization Size
            </Typography>
            <TextField
              select
              variant="outlined"
              name="organizationSize"
              value={formData?.organizationSize || ""}
              defaultValue={formData?.organizationSize || ""}
              onChange={handleChange}
              sx={{
                backgroundColor: "#FBFBFB",
                width: "100%",
                border: "1px solid #C2C2C2",
                borderRadius: "20px",
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "unset",
                },
              }}
            >
              {sizeOptions.map((item) => (
                <MenuItem key={item.id} value={item.title}>
                  {item.title}
                </MenuItem>
              ))}
            </TextField>
          </Box>
        </Box>
      </form>

      <Box display={"flex"} gap={"31px"} width={"100%"} alignItems={"center"}>
        <Typography
          variant="h6"
          sx={{ width: "121px", fontSize: "18px", fontWeight: "600" }}
        >
          CONTACT
        </Typography>
        <div className={classes.horLine}></div>
      </Box>
      <Box>
        <Box sx={{ marginTop: "30px", width: "300px" }}>
          <Typography
            sx={{
              fontSize: "16px",
              color: "#515151",
              marginBottom: "12px",
              fontWeight: "500",
              display: "flex",
              alignItems: "center",
            }}
          >
            Email
          </Typography>
          <TextField
            sx={{
              backgroundColor: "#FBFBFB",
              width: "100%",
              border: "1px solid #C2C2C2",
              borderRadius: "20px",
              "& .MuiOutlinedInput-notchedOutline": {
                border: "unset",
              },
            }}
            placeholder="tdc@mail.com"
            value={formData?.email}
            name="email"
            onChange={handleChange}
          />
        </Box>

        {/* <Box sx={{ marginTop: "30px", width: "300px" }}>
          <Typography
            sx={{
              fontSize: "16px",
              color: "#515151",
              marginBottom: "12px",
              fontWeight: "500",
              display: "flex",
              alignItems: "center",
            }}
          >
            Address
          </Typography>
          <TextField
            sx={{
              backgroundColor: "#FBFBFB",
              width: "100%",
              border: "1px solid #C2C2C2",
              borderRadius: "20px",
              "& .MuiOutlinedInput-notchedOutline": {
                border: "unset",
              },
            }}
            placeholder="124-E, Phase-1"
            name="address"
            onChange={handleChange}
          />
        </Box> */}
      </Box>

      <Box
        display={"flex"}
        gap={"31px"}
        width={"100%"}
        alignItems={"center"}
        marginTop={"50px"}
      >
        <Typography
          variant="h6"
          sx={{ width: "121px", fontSize: "18px", fontWeight: "600" }}
        >
          ABOUT
        </Typography>
        <div className={classes.horLine}></div>
      </Box>

      <Box sx={{ marginTop: "30px", width: "100%" }}>
        <Typography
          sx={{
            fontSize: "16px",
            color: "#515151",
            marginBottom: "12px",
            fontWeight: "500",
            display: "flex",
            alignItems: "center",
          }}
        >
          Tagline
        </Typography>
        <TextField
          sx={{
            backgroundColor: "#FBFBFB",
            width: "100%",
            border: "1px solid #C2C2C2",
            borderRadius: "20px",
            "& .MuiOutlinedInput-notchedOutline": {
              border: "unset",
            },
          }}
          placeholder="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
          name="tagLine"
          value={formData?.tagLine}
          onChange={handleChange}
        />
      </Box>
    </Card>
  );
};

export default EditProfileForm;
