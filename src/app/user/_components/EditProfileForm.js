import { FormControl, MenuItem, Select } from "@material-ui/core";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import {
  Box,
  Container,
  Divider,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import { makeStyles } from "@mui/styles";
import { useEffect, useState } from "react";
import styles from "../User.module.css";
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
    // backgroundColor: '#f5f5f5',
    borderRadius: "50px",
  },
  passwordField: {
    display: "flex",
    alignItems: "center",
    "& button": {},
  },
  horLine: {
    height: "1px",
    width: "100%",
    background: "#E7E7E7",
  },
}));

function processString(inputString) {
  const processedString = inputString?.toLowerCase().replace(/\s/g, "");

  if (processedString?.length < 10) {
    return processedString + "123";
  }

  return processedString;
}

const EditProfileForm = ({ personalInfo, onChange }) => {
  const { fullName, phone, email, whatsapp } =
    personalInfo;
  const [formData, setFormData] = useState();
  useEffect(() => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      fullName: fullName,
      username: processString(fullName),
      password: "",
      confirmPassword: "",
      phone: phone,
      whatsapp: whatsapp,
      email: email,
    }));
  }, [personalInfo,  fullName, phone, email, whatsapp]);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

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
    onChange(obj);
  };

  const classes = useStyles();

  return (
    <Container>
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
                fontWeight: "600",
                display: "flex",
                alignItems: "center",
              }}
            >
              Full Name
            </Typography>
            <TextField
              sx={{
                width: "100%", border: "1px solid rgba(38, 39, 41, 0.1)",
                backgroundColor: "#FBFBFB",
                borderRadius: "20px",
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "unset",
                },
              }}
              placeholder="Full Name"
              name="fullName"
              value={formData?.fullName}
              onChange={handleChange}
            />
          </Box>
          <Box sx={{ marginTop: "30px", width: "300px" }}>
            <Typography
              sx={{
                fontSize: "16px",
                color: "#515151",
                marginBottom: "12px",
                fontWeight: "600",
              }}
            >
              Username
            </Typography>
            <TextField
              sx={{
                width: "100%", border: "1px solid rgba(38, 39, 41, 0.1)",
                backgroundColor: "#FBFBFB",
                borderRadius: "20px",
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "unset",
                },
              }}
              placeholder="User Name"
              name="userName"
              value={formData?.username}
              onChange={handleChange}
              disabled={true}
              className={styles.textField}
            />
          </Box>
        </Box>
        <Box display={"flex"} gap={"29px"} marginBottom={"40px"}>
          <Box sx={{ marginTop: "30px", width: "300px" }}>
            <Typography
              sx={{
                fontSize: "16px",
                color: "color: #515151;",
                marginBottom: "12px",
                fontWeight: "600",
              }}
            >
              Password
            </Typography>
            <TextField
              fullWidth
              sx={{
                width: "100%", border: "1px solid rgba(38, 39, 41, 0.1)",
                backgroundColor: "#FBFBFB",
                borderRadius: "20px",
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "unset",
                },
              }}
              placeholder="Password"
              name="password"
              value={formData?.password}
              onChange={handleChange}
              variant="outlined"
              type={showPassword ? "text" : "password"}
              className={styles.textField}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={togglePasswordVisibility} edge="end">
                      {showPassword ? <Visibility /> : <VisibilityOff />}
                    </IconButton>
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
                fontWeight: "600",
              }}
            >
              Re-Type Password
            </Typography>
            <TextField
              fullWidth
              sx={{
                width: "100%", border: "1px solid rgba(38, 39, 41, 0.1)",
                backgroundColor: "#FBFBFB",
                borderRadius: "20px",
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "unset",
                },
              }}
              placeholder="Re-Type Password"
              name="confirmPassword"
              value={formData?.confirmPassword}
              onChange={handleChange}
              variant="outlined"
              type={showConfirmPassword ? "text" : "password"}
              className={styles.textField}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={toggleConfirmPasswordVisibility}
                      edge="end"
                    >
                      {showConfirmPassword ? <Visibility /> : <VisibilityOff />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Box>
        </Box>
      </form>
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
              CONTACTS
            </Typography>
            <div className={classes.horLine}></div>
          </Box>
          <Divider sx={{ marginTop: "25px" }} flex={1} />
        </div>
        <Box display={"flex"} justifyContent={"space-between"} gap={"20px"}>
          <Box sx={{ marginTop: "30px", width: "300px" }}>
            <Typography
              sx={{
                fontSize: "16px",
                color: "#515151",
                marginBottom: "12px",
                fontWeight: "600",
              }}
            >
              Phone
            </Typography>
            <TextField
              className={styles.textField}
              sx={{
                width: "100%",
                border: "1px solid rgba(38, 39, 41, 0.1)",
                backgroundColor: "#FBFBFB",
                borderRadius: "20px",
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "unset",
                },
              }}
              placeholder="Mobile Number"
              type="text"
              name="phone"
              value={formData?.phone}
              onChange={handleChange}
              variant="outlined"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start" sx={{ marginRight: '12px'}}>
                    <img src="/telephone1.png" alt="phone" width={20} height={20} />
                  </InputAdornment>
                ),
              }}
            />
          </Box>
          <Box sx={{ marginTop: "30px", width: "300px" }}>
            <Typography
              sx={{
                fontSize: "16px",
                color: "#515151",
                marginBottom: "12px",
                fontWeight: "500",
              }}
            >
              WhatsApp
            </Typography>
            <TextField
              fullWidth
              sx={{
                width: "100%", border: "1px solid rgba(38, 39, 41, 0.1)",
                backgroundColor: "#FBFBFB",
                borderRadius: "20px",
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "unset",
                },
              }}
              placeholder="WhatsApp"
              name="whatsapp"
              value={formData?.whatsapp}
              onChange={handleChange}
              variant="outlined"
              className={styles.textField}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start" sx={{ marginRight: '12px'}}>
                    <img src="/whatsapp.png" alt="phone" width={20} height={20} />
                  </InputAdornment>
                ),
              }}
            />
          </Box>
          <Box sx={{ marginTop: "30px", width: "300px" }}>
            <Typography
              sx={{
                fontSize: "16px",
                color: "#515151",
                marginBottom: "12px",
                fontWeight: "600",
              }}
            >
              Email
            </Typography>
            <TextField
              fullWidth
              sx={{
                width: "100%", border: "1px solid rgba(38, 39, 41, 0.1)",
                backgroundColor: "#FBFBFB",
                borderRadius: "20px",
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "unset",
                },
              }}
              placeholder="Email"
              name="email"
              disabled={true}
              value={formData?.email}
              onChange={handleChange}
              variant="outlined"
              className={styles.textField}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start" sx={{ marginRight: '12px'}}>
                    <img src="/mail.png" alt="phone" width={20} height={20} />
                  </InputAdornment>
                ),
              }}
            />
          </Box>
        </Box>
      </form>
     
    </Container>
  );
};

export default EditProfileForm;
