import { Box, TextField, Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";
import { useEffect, useState } from "react";

const useStyles = makeStyles((theme) => ({
  horLine: {
    height: "1px",
    width: "100%",
    background: "#E7E7E7",
  },
  textarea: {
    height: " auto",
    width: "100%",
    border: "1px solid #C2C2C2",
    resize: "none",
    borderRadius: "20px",
    fontSize: "16px",
    color: "rgba(12, 12, 12, 0.70)",
    padding: "22px",
    background: "#FBFBFB",
    fontWeight: "400",
  },
}));

const AboutMe = ({ about, onClick }) => {
  const [aboutData, setAboutData] = useState();
  const [headerTitle, setHeaderTitle] = useState();
  const [returnAboutData, setReturnAboutData] = useState();

  useEffect(() => {
    setAboutData(about?.bio);
    setHeaderTitle(about?.headTitle);
  }, [about]);
  const classes = useStyles();

  const handleBioChange = (event) => {
    setAboutData(event.target.value);
    setReturnAboutData((prev) => {
      return { ...prev, bio: event.target.value };
    });
    onClick({ bio: event.target.value });
  };

  const handleHeaderChange = (event) => {
    setHeaderTitle(event.target.value);
    setReturnAboutData((prev) => {
      return { ...prev, headTitle: event.target.value };
    });
    onClick({ headTitle: event.target.value });
  };

  return (
    <div>
      <Box
        display={"flex"}
        gap={"31px"}
        width={"100%"}
        alignItems={"center"}
        mb={"30px"}
      >
        <Typography
          variant="h6"
          sx={{ width: "121px", fontSize: "18px", fontWeight: "600" }}
        >
          ABOUT ME
        </Typography>
        <div className={classes.horLine}></div>
      </Box>

      <Box>
        <Typography
          sx={{
            fontSize: "16px",
            color: "#515151",
            mb: "6px",
            fontWeight : 600
          }}
        >
          Title
        </Typography>

        <TextField
          // className={classes.textarea}
          onChange={handleHeaderChange}
          value={headerTitle}
          multiline
          rows={1}
          sx={{
            width : "100%",
            border: "1px solid rgba(38, 39, 41, 0.1)",
            backgroundColor: "#FBFBFB",
            borderRadius: "20px",
            "& .MuiOutlinedInput-notchedOutline": {
              border: "unset",
            },
          }}
        ></TextField>
      </Box>
      <Box>
        <Typography
          sx={{
            fontSize: "16px",
            color: "#515151",
            mb: "6px",
            mt: "12px",
            fontWeight: 600
          }}
        >
          Tell About You
        </Typography>

        {/* <TextField 
 multiline
 rows={4}

sx={{height: " auto",
    width: "100%",
    border: "1px solid #C2C2C2",
    resize: "none",
    borderRadius: "20px",
    fontSize: "16px",
    color: "rgba(12, 12, 12, 0.70)",
    padding: "22px",
    
    background: "#FBFBFB",
    fontWeight: "400",}}
    onChange={handleBioChange}
          value={aboutData}> 
  
</TextField> */}
        <TextField
          onChange={handleBioChange}
          value={aboutData}
          multiline
          rows={4}
          sx={{
            width: "100%",
            border: "1px solid rgba(38, 39, 41, 0.1)",
            backgroundColor: "#FBFBFB",
            borderRadius: "20px",
            "& .MuiOutlinedInput-notchedOutline": {
              border: "unset",
            },
          }} />

        {/* <textarea
          className={classes.textarea}
          onChange={handleBioChange}
          value={aboutData}
        ></textarea> */}
      </Box>
    </div>
  );
};

export default AboutMe;
