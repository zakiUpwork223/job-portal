"use client";
import { Button } from "@mui/material";
import { Box, Container } from "@mui/system";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { getJobsbyType } from "../../../lib/redux/slices/userSlice/userThunk";
import FilterBar from "./_components/FilterBar";
import JobsList from "./_components/JobsList";
import { withAuth } from "../../../lib/redux/withAuth";
import CircularProgress from "@mui/material/CircularProgress";
import Image from "next/image";
import error from "../../../public/error.png";

const CompaniesJobsList = () => {
  const [userPostedJobs, setUserPostedJobs] = useState([]);
  const [jobUpdated, setJobUpdated] = useState(false);
  const [jobType, setJobType] = useState("All");
  const [page, setPage] = useState(1);
  const [totalJobs, setTotalJobs] = useState();
  const [loading, setLoading] = useState(true); // Add loading state
  const [failed, setFailed] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await dispatch(
          getJobsbyType({ page: page, limit: 5, type: jobType })
        );
        setTotalJobs(response?.payload?.count);
        const newJobsData = response?.payload?.data?.map((item) => ({
          id: item?.id,
          companyLogo: item?.company?.logo,
          companyId: item?.company?.id,
          jobTitle: item?.jobTitle,
          companyName: item?.company?.name,
          jobDescription: item?.description,
          jobType: item?.jobType,
          jobStatus: item?.jobStatus,
          datePosted: item?.createdAt,
          skills: item?.skills,
          salary: item?.payRate,
          minExperience: item?.minExperience,
          maxExperience: item?.maxExperience,
          endTime: item?.endTime,
          workplaceType: item?.workplaceType,
          totalApplicants: item?.AppliedJob?.length,
          companyIndustry: item?.company?.industry,
          location: item?.location,
        }));
        setUserPostedJobs(newJobsData);
        setLoading(false);
      } catch (error) {
        setLoading(false);
        setFailed(true);
      }
    };

    fetchData();
  }, [dispatch, jobUpdated, jobType, page]);

  return (
    <>
      {loading ? (
        <Box>
          <FilterBar
            jobsCount={totalJobs}
            onChange={(value) => setJobType(value)}
          />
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
          <FilterBar
            jobsCount={totalJobs}
            onChange={(value) => setJobType(value)}
          />

          <JobsList
            jobs={userPostedJobs}
            count={totalJobs}
            statusChange={() => setJobUpdated(!jobUpdated)}
            pageChange={(val) => setPage(val)}
          />
        </Box>
      )}
    </>
  );
};

export default withAuth(CompaniesJobsList);
