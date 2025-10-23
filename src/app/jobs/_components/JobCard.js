"use client";
import { Box, Button, Card, CardContent, Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";
import Image from "next/image";
import { useRouter } from "next/navigation";

const useStyles = makeStyles((theme) => ({
  card: {
    width: "350px",
    height: "480px",
    margin: "20px",
  },
  companyLogo: {
    textAlign: "left",
  },
  logoImage: {
    maxWidth: "100%",
    maxHeight: 100,
    objectFit: "contain",
  },
  applyButton: {
    marginTop: "30px",
  },
  jobTypeButtons: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "15px",
  },
  salary: {
    marginTop: "25px",
    marginLeft: "35px",
    textAlign: "left",
    display: "flex",
    alignItems: "left",
    justifyContent: "left",
  },
  coloredText: {
    fontWeight: "#0D1829",
  },
  lightGreyText: {
    color: "#999FA9",
  },
}));

const JobCard = ({ job, appliedJob, expiredJob }) => {
  const classes = useStyles();
  const router = useRouter();

  const handleApplyJob = () => {
    router.push(`/applyJob?jobId=${job?.id}`);
  };

  return (
    <Card className={classes.card}>
      <Box
        sx={{
          display: "flex",
          marginLeft: "16px",
          marginTop: "20px",
        }}
      >
        <Image
          width={80}
          height={80}
          src={job.companyLogo}
          alt={job.companyName}
        />
      </Box>
      <CardContent>
        <Typography
          sx={{ marginTop: "10px", fontWeight: "500", fontSize: "16px" }}
        >
          {job.jobTitle}
        </Typography>
        <Typography
          sx={{
            marginTop: "15px",
            fontWeight: "400",
            fontSize: "12px",
            color: "#999FA9",
          }}
        >
          {job.companyName}
        </Typography>
        <Typography
          sx={{
            marginTop: "25px",
            fontWeight: "400",
            fontSize: "12px",
            color: "#626973",
          }}
        >
          {job.jobDescription}
        </Typography>
      </CardContent>
      <Box className={classes.applyButton}>
        <Button
          sx={{
            backgroundColor: "#016C36",
            width: "90%",
            marginLeft: "15px",
            textAlign: "center",
            borderRadius: "8px",
          }}
          disabled={appliedJob || expiredJob || job.jobStatus !== "ACTIVE"}
          variant="contained"
          onClick={handleApplyJob}
        >
          {expiredJob && "Expired"}
          {!expiredJob && !appliedJob && job.jobStatus === "ACTIVE" && "Apply"}
          {!expiredJob && appliedJob && job.jobStatus === "ACTIVE" && "Applied"}
          {!expiredJob &&
            !appliedJob &&
            job.jobStatus !== "ACTIVE" &&
            job.jobStatus}
        </Button>
      </Box>
      <Box className={classes.jobTypeButtons}>
        <Button
          variant="outlined"
          sx={{
            width: "170px",
            height: "50px",
            marginLeft: "15px",
            color: "#016C36",
            backgroundColor: "#E4F4EC",
            borderColor: "#E4F4EC",
            borderRadius: "8px",
          }}
        >
          {job?.jobType}
        </Button>
        <Button
          variant="outlined"
          sx={{
            width: "170px",
            height: "50px",
            marginLeft: "15px",
            marginRight: "15px",
            color: "#016C36",
            backgroundColor: "#E4F4EC",
            borderColor: "#E4F4EC",
            borderRadius: "8px",
          }}
        >
          {job.workplaceType}
        </Button>
      </Box>
      <Box className={classes.salary}>
        <Typography
          sx={{ fontSize: "20px", fontWeight: "600" }}
          className={classes.coloredText}
        >
          {`$${job.salary}`}
        </Typography>
        <span
          style={{
            fontSize: "13px",
            fontWeight: "400",
            marginTop: "8px",
            marginLeft: "3px",
          }}
          className={classes.lightGreyText}
        >
          {" "}
          /{job.jobType === "Hourly" ? "Hour" : "Month"}
        </span>
      </Box>
    </Card>
  );
};

export default JobCard;
