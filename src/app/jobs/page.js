"use client";
import {
  Box,
  Button,
  Grid,
  Container,
  Paper,
  InputBase,
  Typography,
} from "@mui/material";
import styles from "../homePage/_components/jobPackages/JobPackages.module.css";
import JobCard from "./_components/JobCard";
import Image from "next/image";
import BoxSVG from "@/app/_assets/svg/box-icon.svg";
import List from "@/app/_assets/svg/list-icon.svg";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  getJobs,
  getUserAppliedJobs,
  getJobsbyType,
} from "../../../lib/redux/slices/userSlice/userThunk";
import findBtn from "../_assets/png/btnSearch.png";
import { withAuth } from "../../../lib/redux/withAuth";
import { CircularProgress } from "@mui/material";
import error from "../../../public/error.png";

const JobsPage = () => {
  const [jobsData, setJobsData] = useState([]);
  const [appliedJobsData, setAppliedJobsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const dispatch = useDispatch();
  let appliedJob = false;
  let expiredJob = false;
  useEffect(() => {
    const fetchData = async () => {
      try {
        const allJobsResponse = await dispatch(getJobs());
        const myJobsResponse = await dispatch(
          getJobsbyType({ page: "all", limit: "all", type: "all" })
        );
        const response = allJobsResponse?.payload.filter(
          (first) =>
            !myJobsResponse?.payload?.data?.some(
              (second) => second.id === first.id
            )
        );
        const newJobsData = response.map((item) => ({
          id: item.id,
          companyLogo: item.company.logo,
          jobTitle: item.jobTitle,
          companyName: item.company.name,
          jobDescription: item.description,
          jobType: item.jobType,
          skills: item.skills,
          salary: item.payRate,
          jobStatus: item.jobStatus,
          minExperience: item.minExperience,
          maxExperience: item.maxExperience,
          endTime: item.endTime,
          workplaceType: item.workplaceType,
          applicantCount: item.applicantCount,
          location: item.location,
        }));
        setJobsData(newJobsData);
        setLoading(false); // Loading is Complete
      } catch (error) {
        setLoading(false);
        setFailed(true);
      }
    };

    const fetchAppliedJobs = async () => {
      const response = await dispatch(getUserAppliedJobs());
      setAppliedJobsData(response.payload);
    };

    fetchData();
    fetchAppliedJobs();
  }, [dispatch]);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Add Search Logic");
  };

  return (
    <>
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
          <Image src={error} alt="Error" />
        </Box>
      ) : (
        <Box sx={{ marginTop: "80px" }}>
          <Box sx={{ marginTop: "40px" }}>
            <Box className={styles.JobPackages}>
              <Box className={styles.header}>
                <Typography
                  variant="h4"
                  sx={{
                    fontSize: "20px",
                    fontWeight: "500",
                    marginLeft: "25px",
                  }}
                >{`Showing ${jobsData.length} Job results`}</Typography>
                <Box className={styles.headerOptions}></Box>
              </Box>
            </Box>
          </Box>
          <Box className={styles.JobPackages}>
            <Grid container spacing={5}>
              {jobsData.length > 0 &&
                jobsData.map((job, index) => (
                  <Grid item key={index} xs={12} sm={6} md={4}>
                    {(() => {
                      appliedJob = appliedJobsData.some(
                        (appliedJob) => appliedJob.jobId === job.id
                      );
                      const givenDate = new Date(job.endTime);
                      const currentDate = new Date();
                      expiredJob = currentDate > givenDate;
                    })()}
                    <JobCard
                      job={job}
                      appliedJob={appliedJob}
                      expiredJob={expiredJob}
                    />
                  </Grid>
                ))}
            </Grid>
          </Box>
        </Box>
      )}
    </>
  );
};

export default withAuth(JobsPage);
