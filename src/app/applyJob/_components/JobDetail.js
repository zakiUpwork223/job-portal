import { Chip, Grid, Typography, Box } from "@mui/material";
import { makeStyles } from "@mui/styles";
import Image from "next/image";
import viewsIcon from "../../_assets/png/Views.png";
import locationIcon from "../../_assets/png/location.png";
import timeIcon from "../../_assets/png/Time.png";
import applicantsIcon from "../../_assets/png/applicants.png";

const useStyles = makeStyles((theme) => ({
  skills: {
    display: "flex",
    flexWrap: "wrap",
    gap: 5,
    marginTop: "8px",
    marginLeft: "15px",
  },
  chipText: {
    fontSize: "22px",
  },
}));

const JobDetail = ({ jobData }) => {
  const classes = useStyles();
  console.log("job data is ", jobData);
  const todaysDate = new Date();
  const endDate = new Date(jobData?.endTime);
  const diffTime = Math.abs(endDate - todaysDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return (
    <div>
      <Typography
        sx={{
          fontSize: "25px",
          fontWeight: "500",
          marginTop: "20px",
          marginLeft: "20px",
        }}
        gutterBottom
      >
        {jobData?.jobTitle}
      </Typography>
      <Typography
        sx={{
          fontSize: "19px",
          color: "#999FA9",
          fontWeight: "400",
          marginTop: "8px",
          marginLeft: "20px",
        }}
        gutterBottom
      >
        {jobData?.company?.name}
      </Typography>
      <Typography
        sx={{
          width: "600px",
          color: "#626973",
          fontSize: "20px",
          fontWeight: "300",
          marginTop: "8px",
          marginLeft: "20px",
        }}
        variant="body1"
        paragraph
      >
        {jobData?.description}
      </Typography>

      <Box sx={{ display: "flex", marginLeft: "20px", marginTop: "35px" }}>
        {/* <Image src={viewsIcon} alt="Views" />
        <Typography sx={{ marginLeft: "15px" }}>Views</Typography> */}
        <Image
          src={locationIcon}
          alt="Location"
          style={{ marginLeft: "40px", marginTop: "-4px" }}
        />
        <Typography sx={{ marginLeft: "15px" }}>{jobData?.location}</Typography>
        <Image
          src={timeIcon}
          alt="Remaining Time"
          style={{ marginLeft: "40px" }}
        />
        <Typography sx={{ marginLeft: "15px" }}>
          {diffDays} Days Remaining
        </Typography>
        <Image
          src={applicantsIcon}
          alt="Applicants"
          style={{ marginLeft: "40px" }}
        />
        <Typography sx={{ marginLeft: "15px" }}>
          {jobData?.applicantCount} Applicants
        </Typography>
      </Box>

      <Typography
        sx={{
          fontSize: "25px",
          fontWeight: "500",
          marginTop: "50px",
          marginLeft: "20px",
        }}
        gutterBottom
      >
        Skills
      </Typography>
      <div className={classes.skills}>
        {jobData?.skills?.map((skill, index) => (
          <Chip
            className={classes.skills}
            sx={{
              fontSize: "22px",
              fontWeight: "400",
              padding: "3px 12px 9px 12px",
            }}
            key={index}
            label={skill}
            variant="outlined"
          />
        ))}
      </div>
      <div
        style={{
          marginTop: "80px",
          marginLeft: "20px",
        }}
      >
        <Typography
          sx={{
            fontSize: "25px",
            fontWeight: "500",
          }}
          variant="h5"
          gutterBottom
        >
          Requirements
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={6} sm={6}>
            <Typography
              sx={{ fontWeight: "500", fontSize: "22px" }}
              variant="h6"
            >
              Availability:
            </Typography>
          </Grid>
          <Grid item xs={6} sm={6}>
            <Typography
              sx={{ fontWeight: "400", fontSize: "20px", color: "#636363" }}
            >
              {jobData?.jobType}
            </Typography>
          </Grid>
          <Grid item xs={6} sm={6}>
            <Typography
              sx={{ fontWeight: "500", fontSize: "22px" }}
              variant="h6"
            >
              Experience Level:
            </Typography>
          </Grid>
          <Grid item xs={6} sm={6}>
            <Typography
              sx={{ fontWeight: "400", fontSize: "20px", color: "#636363" }}
              variant="h6"
            >
              ( {jobData?.minExperience} - {jobData?.maxExperience} Years )
            </Typography>
          </Grid>
          <Grid item xs={6} sm={6}>
            <Typography
              sx={{ fontWeight: "500", fontSize: "22px" }}
              variant="h6"
            >
              Workplace:
            </Typography>
          </Grid>
          <Grid item xs={6} sm={6}>
            <Typography
              sx={{ fontWeight: "400", fontSize: "20px", color: "#636363" }}
              variant="h6"
            >
              {jobData?.workplaceType}
            </Typography>
          </Grid>
        </Grid>
      </div>
    </div>
  );
};

export default JobDetail;
