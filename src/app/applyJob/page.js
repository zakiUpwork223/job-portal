"use client";
import { Button, Container, Grid, Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import "react-toastify/dist/ReactToastify.css";
import CustomizationDialog from "../_components/CustomizationDialog";
import JobModal from "./_components/JobModal";
import JobDetail from "./_components/JobDetail";
import { Box } from "@mui/system";
import { withAuth } from "../../../lib/redux/withAuth";
import { getJobById } from "../../../lib/redux/slices/userSlice/userThunk";
import { useDispatch } from "react-redux";
import { CircularProgress } from "@mui/material";

const useStyles = makeStyles(() => ({
  container: {
    width: "100%",
    height: "800px",
    padding: "10px",
    backgroundColor: "#f9f9f9",
    position: "relative",
  },
  logoContainer: {
    height: "400px",
    width: "296px",
    position: "absolute",
    top: "30px",
    left: "20px",
  },
  logo: {
    maxWidth: "100%",
  },
  pricing: {
    textAlign: "center",
    marginTop: "5px",
  },
  applyButton: {
    position: "absolute",
    bottom: "60px",
    right: "30px",
  },
}));

const JobDetailPage = () => {
  const classes = useStyles();
  const router = useRouter();
  const dispatch = useDispatch();
  const [jobId, setJobId] = useState("");
  const [jobData, setJobData] = useState({});
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const searchParams = useSearchParams();

  useEffect(() => {
    const id = searchParams.get("jobId");
    setJobId(id);
    const fetchData = async () => {
      try {
        const response = await dispatch(getJobById(id));
        setJobData(response?.payload);
        setLoading(false);
      } catch (error) {
        setLoading(false);
        setFailed(true);
      }
    };

    fetchData();
  }, []);

  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(!isOpen);
  };
  const onRequestClose = () => {
    setIsOpen(false);
  };

  return (
    <Container
      className={classes.container}
      sx={{
        borderRadius: "20px",
        backgroundColor: "#FAF8F8",
        marginTop: "80px",
      }}
    >
      <CustomizationDialog
        isOpen={isOpen}
        onRequestClose={onRequestClose}
        title={"Apply to TDC"}
      >
        <JobModal
          id={jobId}
          submitButtonClick={() => {
            setIsOpen(false);
            router.push("/jobs");
          }}
        />
      </CustomizationDialog>
      {loading ? (
        <Box>
          <Container
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "100vh",
            }}
          >
            <CircularProgress />
          </Container>
        </Box>
      ) : failed ? (
        <Box sx={{ textAlign: "center" }}>
          <Image src={"/error.png"} alt="Error" />
        </Box>
      ) : (
        <>
          <Grid
            sx={{
              height: "280px",
              width: "180px",
              position: "absolute",
              top: "30px",
              right: "50px",
            }}
          >
            <Image
              width={180}
              height={180}
              src={jobData?.company?.logo}
              alt="Company Logo"
              className={classes.logo}
            />
            <div className={classes.pricing}>
              <Typography variant="h6" gutterBottom>
                {`$${jobData?.payRate}/${
                  jobData?.jobType === "Hourly" ? "Hour" : "Month"
                }`}
              </Typography>
            </div>
          </Grid>
          <Grid container spacing={2}>
            <Grid item xs={8}>
              <JobDetail jobData={jobData} />
            </Grid>
          </Grid>
          <Box
            sx={{
              display: "flex",
              justifyContent: "end",
              marginTop: "100px",
              marginRight: "30px",
            }}
          >
            <Button
              variant="contained"
              onClick={handleOpen}
              sx={{
                height: "72px",
                width: "296px",
                backgroundColor: "#016C36",
                fontWeight: "500",
                fontSize: "20px",
              }}
            >
              Apply for this Job
            </Button>
          </Box>
        </>
      )}
    </Container>
  );
};

export default withAuth(JobDetailPage);
