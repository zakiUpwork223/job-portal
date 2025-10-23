import { Box, Button, Typography } from "@mui/material";
import React from "react";
import styles from "./JobData.module.css";
import Image from "next/image";
import { useRouter } from "next/navigation";

const JobData = ({ jobData }) => {
  const router = useRouter();
  const payType = jobData?.jobType === "Hourly" ? "Hour" : "Month";

  const handleBackToJobsList = () => {
    router.push("/posted-company-jobs");
  };

  return (
    <Box className={styles.LeftBox}>
      <Box>
        <Box sx={{ marginTop: "30px" }}>
          <Image
            src={jobData?.companyLogo}
            width={200}
            height={200}
            alt="Picture of the author"
          />
          <Typography
            sx={{ fontWeight: "500", fontSize: "25px", marginTop: "20px" }}
          >
            {jobData?.jobTitle}
          </Typography>
          <Typography
            sx={{ fontWeight: "500", fontSize: "22px", marginTop: "20px" }}
          >
            {`$${jobData?.salary}/${payType}`}
          </Typography>
        </Box>
        <Box sx={{ marginTop: "80px" }}>
          <Button
            sx={{
              width: "250px",
              height: "60px",
              marginBottom: "30px",
              backgroundColor: "#016C36",
              borderRadius: "8px",
              "&:hover": {
                backgroundColor: "#016C36",
              },
            }}
            onClick={handleBackToJobsList}
          >
            <Typography sx={{ color: "white" }}>Back to View Jobs</Typography>
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default JobData;
