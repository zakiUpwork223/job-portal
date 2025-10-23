"use client";
import React from "react";
import ApplicantsList from "./_components/ApplicantsList";
import JobData from "./_components/JobData";
import { Box, Typography, Container } from "@mui/material";
import styles from "./JobApplicants.module.css";
import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  getJobApplicants,
  getJobById,
} from "../../../lib/redux/slices/userSlice/userThunk";
import { withAuth } from "../../../lib/redux/withAuth";
import { CircularProgress } from "@mui/material";
import Image from "next/image";
import error from "../../../public/error.png";

const JobApplicants = () => {
  const [jobApplicants, setJobApplicants] = useState([]);
  const [jobData, setJobData] = useState({});
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const dispatch = useDispatch();
  const params = useSearchParams();

  const jobId = params.get("jobId");
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await dispatch(getJobApplicants(jobId));
        if (response.payload) {
          setLoading(false);
        } else {
          setFailed(true);
          setLoading(false);
        }
        const applicantsData = response?.payload?.map((item) => ({
          id: item?.id,
          avatar: item?.User?.profile?.avatar || null,
          name: `${item?.User?.firstName || ""}${
            item?.User?.firstName || ("" && item?.User?.middleName) || ""
              ? " "
              : ""
          }${item?.User?.middleName || ""}${
            ((item?.User?.firstName || "" || item?.User?.middleName || "") &&
              item?.User?.lastName) ||
            ""
              ? " "
              : ""
          }${item?.User?.lastName || ""}`,
          headTitle: item?.User?.profile?.headTitle,
          bio: item?.User?.profile?.bio,
          resume: item.resume,
          appliedDate: item.createdAt,
        }));
        setJobApplicants(applicantsData);
      } catch (error) {}
    };

    const fetchJobById = async () => {
      try {
        const response = await dispatch(getJobById(jobId));
        const jobData = {
          jobTitle: response?.payload?.jobTitle,
          companyLogo: response?.payload?.company?.logo,
          jobType: response?.payload?.jobType,
          salary: response?.payload?.payRate,
        };
        setJobData(jobData);
      } catch (error) {}
    };

    fetchData();
    fetchJobById();
  }, [dispatch, jobId]);

  return (
    <>
      {loading ? (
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
      ) : failed ? (
        <>
          <Box sx={{ textAlign: "center" }}>
            <Image src={error} alt="Failed to load Data" />
          </Box>
        </>
      ) : (
        <Box sx={{ marginTop: "60px" }} className={styles.mainBox}>
          <Box className={styles.Box1}>
            <JobData jobData={jobData} />
          </Box>
          <Box className={styles.Box2}>
            {jobApplicants.length === 0 && (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  marginTop: "50px",
                  marginLeft: "50px",
                }}
              >
                <Typography sx={{ fontSize: "30px", fontWeight: "500" }}>
                  {" "}
                  No Applicants to View
                </Typography>
              </Box>
            )}
            {jobApplicants?.length > 0 &&
              jobApplicants.map((applicant) => (
                <ApplicantsList key={applicant.id} applicant={applicant} />
              ))}
          </Box>
        </Box>
      )}
    </>
  );
};

export default withAuth(JobApplicants);
