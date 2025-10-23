"use client";
import React from "react";
import "../styles/Home.css";
import Grid from "@mui/material/Grid";
import { Box, Container } from "@mui/system";
// import ImgMediaCard from "../_components/Ads/Ads";
import RecipeReviewCard from "../_components/PostCard/PostCard";
import LizardCards from "../_components/ProfileIntro/ProfileIntro";
import AlignItemsList from "../_components/features/AlignItemsList";
// import ImageAvatars from "../_components/ActiveFriends/ActiveFriends";
// import Chat from "../_components/Chat/Chat";
import SearchRightPanel from "@/app/generic-search/_components/SearchRightPanel";
import CreatePost from "../_components/CreatePost/CreatePost";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getConnectedUsers,
  getMyProfile,
} from "../../../../lib/redux/slices/userSlice/userThunk";
import { CircularProgress } from "@mui/material";
import Image from "next/image";
import error from "../../../../public/error.png";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  getJobs,
  getPosts,
  getUserFeed,
  getJobsbyType,
  getUserAppliedJobs,
} from "../../../../lib/redux/slices/userSlice/userThunk";
import { updateUserConnections } from "../../../../lib/redux/slices/userSlice/userSlice";
import { joinNotificationRoom } from "../../../../lib/services/socket";
import CustomizationDialog from "@/app/_components/CustomizationDialog";
import JobModal from "@/app/applyJob/_components/JobModal";
import SideChat from "@/app/messages/_components/SideChat";
import Chat from "../_components/Chat/Chat";

const DashboardHome = () => {
  const dispatch = useDispatch();
  const myProfile = useSelector((state) => state.user.userProfile);

  const [posts, setPosts] = useState([]);
  const [getData, setGetData] = useState([]);
  const [feed, setFeed] = useState([]);
  const [profileData, SetProfileData] = useState({});
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [jobsData, setJobsData] = useState([]);
  const [appliedJobsData, setAppliedJobsData] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [jobId, setJobId] = useState("");

  const handleOpen = () => {
    setIsOpen(!isOpen);
  };
  const onRequestClose = () => {
    setIsOpen(false);
  };

  let appliedJob = false;
  let expiredJob = false;

  useEffect(() => {
    if (myProfile?.id) {
      joinNotificationRoom(myProfile?.id);
    }
  }, [myProfile?.id]);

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
        // const newJobsData = response.map((item) => ({
        //   id: item.id,
        //   companyLogo: item.company.logo,
        //   jobTitle: item.jobTitle,
        //   companyName: item.company.name,
        // }));
        setJobsData(response);
      } catch (error) {}
    };

    const fetchAppliedJobs = async () => {
      const response = await dispatch(getUserAppliedJobs());
      setAppliedJobsData(response.payload);
    };

    fetchData();
    fetchAppliedJobs();
  }, [dispatch]);

  useEffect(() => {
    const fetchConnections = async () => {
      try {
        const connections = await dispatch(getConnectedUsers());
        dispatch(updateUserConnections(connections?.payload));
      } catch (error) {}
    };
    const fetchUserFeed = async () => {
      try {
        const userFeed = await dispatch(getUserFeed());
        setFeed(userFeed?.payload?.data);
      } catch (error) {}
    };
    const fetchData = async () => {
      try {
        const postsResponse = await dispatch(getPosts());
        setPosts(postsResponse?.payload?.data);
        const response = await dispatch(getMyProfile());
        if (response.payload) {
          setLoading(false);
        } else {
          setFailed(true);
          setLoading(false);
        }
        const fullName = response?.payload?.firstName || "";
        const middleName = response?.payload?.middleName || "";
        const lastName = response?.payload?.lastName || "";
        const profile = {
          name: `${fullName}${fullName && middleName ? " " : ""}${middleName}${
            (fullName || middleName) && lastName ? " " : ""
          }${lastName}`,
          profilePic: response?.payload?.profile?.avatar,
          cover: response?.payload?.profile?.cover,
          headTitle: response?.payload?.profile?.headTitle,
          phone: response?.payload?.mobilePhone,
          email: response?.payload?.email,
          workExperience: response?.payload?.profile?.work_experience,
          education: response?.payload?.profile?.education,
        };
        SetProfileData(profile);
      } catch (error) {}
    };
    fetchData();
    // fetchUserFeed();
    fetchConnections();
  }, [dispatch, getData]);
  return (
    <>
      <Box sx={{ maxWidth: "1400px", margin: "auto", marginTop: "80px" }}>
        <Grid container spacing={2}>
          <CustomizationDialog
            isOpen={isOpen}
            onRequestClose={onRequestClose}
            title={"Apply to TDC"}
          >
            <JobModal
              id={jobId}
              submitButtonClick={() => {
                setIsOpen(false);
                // router.push("/jobs");
              }}
            />
          </CustomizationDialog>
          <Grid item xs={3}>
            {/* {(() => {
            appliedJob = appliedJobsData.some(
              (appliedJob) => appliedJob.jobId === job.id
            );
            const givenDate = new Date(job.endTime);
            const currentDate = new Date();
            expiredJob = currentDate > givenDate;
          })()} */}
            <AlignItemsList
              jobsData={jobsData}
              appliedJob={appliedJob}
              expiredJob={expiredJob}
              openModal={handleOpen}
              setJobId={setJobId}
            />
          </Grid>
          <Grid item xs={6}>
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
              <LizardCards profileData={profileData} />
            )}
            <CreatePost
              profileData={profileData}
              setGetData={() => setGetData(!getData)}
            />
            {posts?.length > 0 &&
              posts.map((item) => (
                <RecipeReviewCard
                  key={item?.id}
                  postItem={item}
                  setGetData={() => setGetData(!getData)}
                />
              ))}
          </Grid>
          <Grid item xs={3}>
            {/* <ImageAvatars /> */}
            <SearchRightPanel />
          </Grid>
        </Grid>
      </Box>
      {/* <Box sx={{ position: "relative" }}>
        <Box
          sx={{
            position: "fixed",
            bottom: 0,
            right: 0,
          }}
        >
          <SideChat />
        </Box>
        <Box
          sx={{ display: "flex", justifyContent: "flex-end", width: "100%" }}
        >
          <Chat />
        </Box>
      </Box> */}
    </>
  );
};

export default DashboardHome;
