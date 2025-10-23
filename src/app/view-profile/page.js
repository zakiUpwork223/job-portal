"use client";
import React from "react";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import { Box, Container } from "@mui/system";
import ImgMediaCard from "../dashboard/_components/Ads/Ads";
import ImageAvatars from "../dashboard/_components/ActiveFriends/ActiveFriends";
import Chat from "../dashboard/_components/Chat/Chat";
import ActionAreaCard from "./_components/PublisherProfile";
import PublisherProfileSideBar from "./_components/PublisherProfileSideBar";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  getMyProfile,
  getUserProfile,
  getConnectedUsers,
  getConnectionRequests,
  getSentConnectionRequests,
} from "../../../lib/redux/slices/userSlice/userThunk";
import { withAuth } from "../../../lib/redux/withAuth";
import { CircularProgress } from "@mui/material";
import Image from "next/image";
import error from "../../../public/error.png";
import SearchRightPanel from "../generic-search/_components/SearchRightPanel";
import { useSearchParams } from "next/navigation";

const UserProfileDetails = () => {
  const dispatch = useDispatch();
  const params = useSearchParams();

  const userId = params.get("userId");

  const [getData, setGetData] = useState(false);
  const [generalUserData, setGeneralUserData] = useState({});
  const [education, setEducation] = useState([]);
  const [workData, setWorkData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [isUserProfile, setIsUserProfile] = useState(false);
  const [sentRequests, setSentRequests] = useState([]);
  const [connectionRequests, setConnectionRequests] = useState([]);

  useEffect(() => {
    const fetchRequests = async () => {
      const requestsResponse = await dispatch(getConnectionRequests());
      setConnectionRequests(requestsResponse?.payload);
    };
    const fetchConnections = async () => {
      try {
        const connections = await dispatch(getConnectedUsers());
        dispatch(updateUserConnections(connections?.payload));
      } catch (error) {}
    };
    const fetchSentConnectionRequest = async () => {
      const sentRequestsResponse = await dispatch(getSentConnectionRequests());
      console.log("Response is ", sentRequestsResponse?.payload);
      setSentRequests(sentRequestsResponse?.payload);
    };
    const fetchData = async () => {
      try {
        if (userId) {
          setIsUserProfile(true);
          const response = await dispatch(getUserProfile(userId));
          if (response.payload) {
            setLoading(false);
          } else {
            setFailed(true);
            setLoading(false);
          }
          const fullName = response?.payload?.firstName || "";
          const middleName = response?.payload?.middleName || "";
          const lastName = response?.payload?.lastName || "";
          const userData = {
            name: `${fullName}${
              fullName && middleName ? " " : ""
            }${middleName}${
              (fullName || middleName) && lastName ? " " : ""
            }${lastName}`,
            headTitle: response?.payload?.profile?.headTitle,
            phone: response?.payload?.mobilePhone,
            email: response?.payload?.email,
            avatar: response?.payload?.profile?.avatar,
            cover: response?.payload?.profile?.cover,
            bio: response?.payload?.profile?.bio,
            address: response?.payload?.profile?.address?.houseNo,
            city: response?.payload?.profile?.address?.city,
            country: response?.payload?.profile?.address?.country,
          };
          setGeneralUserData(userData);
          setWorkData(response.payload?.profile?.work_experience);
          setEducation(response.payload?.profile?.education);
        } else {
          const myProfileResponse = await dispatch(getMyProfile());
          if (myProfileResponse.payload) {
            setLoading(false);
          } else {
            setFailed(true);
            setLoading(false);
          }
          const fullName = myProfileResponse?.payload?.firstName || "";
          const middleName = myProfileResponse?.payload?.middleName || "";
          const lastName = myProfileResponse?.payload?.lastName || "";
          const userData = {
            name: `${fullName}${
              fullName && middleName ? " " : ""
            }${middleName}${
              (fullName || middleName) && lastName ? " " : ""
            }${lastName}`,
            headTitle: myProfileResponse?.payload?.profile?.headTitle,
            phone: myProfileResponse?.payload?.mobilePhone,
            email: myProfileResponse?.payload?.email,
            avatar: myProfileResponse?.payload?.profile?.avatar,
            cover: myProfileResponse?.payload?.profile?.cover,
            bio: myProfileResponse?.payload?.profile?.bio,
            address: myProfileResponse?.payload?.profile?.address?.houseNo,
            city: myProfileResponse?.payload?.profile?.address?.city,
            country: myProfileResponse?.payload?.profile?.address?.country,
          };
          setGeneralUserData(userData);
          setWorkData(myProfileResponse.payload?.profile?.work_experience);
          setEducation(myProfileResponse.payload?.profile?.education);
        }
      } catch (error) {
        console.log("Error is ", error);
      }
    };

    fetchSentConnectionRequest();
    fetchRequests();
    fetchConnections();
    fetchData();
  }, [userId, dispatch, getData]);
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
        <Box sx={{ maxWidth: "1400px", margin: "auto", marginTop: "20px" }}>
          <Grid
            container
            spacing={3}
            direction="row"
            justifyContent="space-between"
            sx={{ marginTop: "55px" }}
          >
            <Grid item>
              <PublisherProfileSideBar />
            </Grid>
            <Grid item xs={6} flex={1}>
              <Stack spacing={1.5}>
                <ActionAreaCard
                  userData={generalUserData}
                  education={education}
                  workData={workData}
                  isUserProfile={isUserProfile}
                  sentRequests={sentRequests}
                  connectionRequests={connectionRequests}
                  setGetData={() => setGetData(!getData)}
                />
              </Stack>
            </Grid>
            <Grid item xs={3} flex={1}>
              <SearchRightPanel />
              {/* <Stack spacing={1.5}>
                <ImageAvatars />
                <Box sx={{ maxHeight: 250 }}>
                  <ImgMediaCard />
                </Box>
                <Chat />
              </Stack> */}
            </Grid>
          </Grid>
        </Box>
      )}
    </>
  );
};
export default withAuth(UserProfileDetails);
