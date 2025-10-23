import { Box, Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";
import ExperienceCard from "./ExperienceCard";

const useStyles = makeStyles((theme) => ({
  horLine: {
    height: "1px",
    // width: "100%",
    // background: "#E7E7E7",
    backgroundColor: "red",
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

const Experience = ({ experienceClick, experience, getData }) => {
  // console.log("iddddd22", experience);
  const classes = useStyles();
  // console.log(experience, "experience");
  return (
    <>
      <div>
        <Box
          display={"flex"}
          // gap={"31px"}
          width={"100%"}
          alignItems={"center"}
          justifyContent={"space-between"}
          mb={"20px"}
        >
          <Typography
            variant="h6"
            sx={{ width: "121px", fontSize: "18px", fontWeight: "600" }}
          >
            EXPERIENCE
          </Typography>
          {/* <div className={classes.horLine}></div> */}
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
        {experience ? (
          experience?.map((item) => (
            <ExperienceCard
              key={item.id}
              item={item}
              succeed={() => getData()}
            />
          ))
        ) : (
          <Typography>Add Experience</Typography>
        )}
      </div>
    </>
  );
};

export default Experience;
