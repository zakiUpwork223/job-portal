import { Box, Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";
import EducationCard from "./EducationCard";

const useStyles = makeStyles((theme) => ({
  horLine: {
    height: "1px",
    width: "100%",
    background: "#E7E7E7",
  },
  experCon: {
    height: " 170px",
    width: "100%",
    border: "1px solid #C2C2C2",
    resize: "none",
    borderRadius: "20px",
    fontSize: "16px",
    color: "rgba(12, 12, 12, 0.70)",
    padding: "26px",
    background: "#FBFBFB",
    fontWeight: "400",
    position: "relative",
  },
}));

const Education = ({ experienceClick, education, getData }) => {
  const classes = useStyles();
  return (
    <div>
      <Box
        display={"flex"}
        gap={"31px"}
        width={"100%"}
        alignItems={"center"}
        justifyContent={"space-between"}
        mb={"20px"}
      >
        <Typography
          variant="h6"
          sx={{ width: "121px", fontSize: "18px", fontWeight: "600" }}
        >
          EDUCATION
        </Typography>

        <Box sx={{ cursor: "pointer" }} onClick={experienceClick}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
          >
            <path
              d="M25.3346 17.3307H17.3346V25.3307H14.668V17.3307H6.66797V14.6641H14.668V6.66406H17.3346V14.6641H25.3346V17.3307Z"
              fill="#016C36"
            />
          </svg>
        </Box>
      </Box>
      {education ? (
        education?.map((item, index) => (
          <EducationCard key={item.id} succeed={() => getData()} item={item} />
        ))
      ) : (
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography>Add Education</Typography>
        </Box>
      )}
    </div>
  );
};

export default Education;
