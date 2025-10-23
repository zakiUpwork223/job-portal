"use client";
import React, { useEffect, useState } from "react";
import FilterBar from "./_components/FilterBar";
import JobsListCard from "./_components/JobsListCard";
import MainProfileCard from "./_components/MainProfileCard";
import UserProfileCard from "./_components/UserProfileCard";
import SearchLeftPanel from "./_components/SearchLeftPanel";
import SearchRightPanel from "./_components/SearchRightPanel";
import CompanyProfilesCard from "./_components/CompanyProfilesCard";
import {
  Box,
  CircularProgress,
  Divider,
  Grid,
  Typography,
} from "@mui/material";
import { Card } from "@material-ui/core";
import { CardContent } from "@mui/material";
import "./SearchModule.css";
import { useDispatch } from "react-redux";
import { useRouter, useSearchParams } from "next/navigation";
import {
  genericSearch,
  getConnectedUsers,
  getConnectionRequests,
  getSentConnectionRequests,
} from "../../../lib/redux/slices/userSlice/userThunk";
import { withAuth } from "../../../lib/redux/withAuth";
import { updateUserConnections } from "../../../lib/redux/slices/userSlice/userSlice";
import { Container } from "@mui/system";
import Image from "next/image";

// const mainProfile = {
//   id: 1,
//   pic: "",
//   name: "Person 2",
//   headTitle: "UI/UX Designer",
//   location: "Lahore, Pakistan",
//   experience: "Experience Senior Designer  The Dev Corporate · Full-time",
// };

const SearchPage = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const params = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [getData, setGetData] = useState(false);
  const [userProfiles, setUserProfiles] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [sentRequests, setSentRequests] = useState([]);
  const [connectionRequests, setConnectionRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const localStorageText = params.get("searchText");
  // const localStorageText = localStorage.getItem("searchText");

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
        setSearchText(localStorageText);
        const searchTextObject = {
          text: localStorageText,
          job: true,
          user: true,
          company: true,
        };
        const response = await dispatch(genericSearch(searchTextObject));
        setUserProfiles(response?.payload?.users);
        setJobs(response?.payload?.jobs);
        setCompanies(response?.payload?.companies);
        setLoading(false);
      } catch (error) {
        setLoading(false);
        setFailed(true);
      }
    };
    fetchSentConnectionRequest();
    fetchRequests();
    fetchConnections();
    fetchData();
  }, [localStorageText, dispatch, getData]);

  const handleFilteredSearch = (filter) => {
    router.push(`/filtered-search?filter=${filter}&searchText=${searchText}`);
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
          <Image src={"/error.png"} alt="Error" />
        </Box>
      ) : (
        <Box sx={{ marginTop: "80px" }}>
          {/* <Card>
            <FilterBar />
          </Card> */}
          <Box sx={{ maxWidth: "1200px", margin: "auto", marginTop: "20px" }}>
            <Grid container spacing={3}>
              <Grid item xs={3}>
                <SearchLeftPanel />
              </Grid>
              <Grid className="scrollable-container" item xs={6}>
                {/* <Card
              style={{
                border: "0.02px solid",
                borderColor: "#D3D3D3",
                borderRadius: "2px",
              }}
            >
              <CardContent>
                <MainProfileCard userProfile={mainProfile} />
              </CardContent>
            </Card> */}
                {userProfiles?.length > 0 && (
                  <Card
                    id="people"
                    style={{
                      border: "0.02px solid",
                      borderColor: "#D3D3D3",
                      borderRadius: "2px",
                      marginTop: "20px",
                    }}
                  >
                    <CardContent>
                      <Typography
                        sx={{
                          fontWeight: "600",
                          fontSize: "25px",
                        }}
                      >
                        People
                      </Typography>
                      <Divider />
                      {userProfiles.map((item) => (
                        <Box key={item.id} sx={{ marginTop: "30px" }}>
                          <UserProfileCard
                            userProfile={item}
                            sentRequests={sentRequests}
                            connectionRequests={connectionRequests}
                            setGetData={() => setGetData(!getData)}
                          />
                        </Box>
                      ))}
                      <Typography
                        sx={{
                          cursor: "pointer",
                          textAlign: "center",
                          marginTop: "10px",
                          color: "grey",
                          "&:hover": {
                            color: "green",
                          },
                        }}
                        onClick={() => handleFilteredSearch("people")}
                      >
                        See all people results
                      </Typography>
                    </CardContent>
                  </Card>
                )}
                {jobs?.length > 0 && (
                  <Card
                    id="jobs"
                    style={{
                      marginTop: "20px",
                      border: "0.02px solid",
                      borderColor: "#D3D3D3",
                      borderRadius: "2px",
                    }}
                  >
                    <CardContent>
                      <Typography sx={{ fontWeight: "600", fontSize: "25px" }}>
                        Jobs
                      </Typography>
                      <Divider />
                      {jobs.map((item) => (
                        <Box key={item.id} sx={{ marginTop: "30px" }}>
                          <JobsListCard userProfile={item} />
                        </Box>
                      ))}
                      <Typography
                        sx={{
                          cursor: "pointer",
                          textAlign: "center",
                          marginTop: "10px",
                          color: "grey",
                          "&:hover": {
                            color: "green",
                          },
                        }}
                        onClick={() => handleFilteredSearch("jobs")}
                      >
                        See all jobs results
                      </Typography>
                    </CardContent>
                  </Card>
                )}
                {companies?.length > 0 && (
                  <Card
                    id="companies"
                    style={{
                      marginTop: "20px",
                      border: "0.02px solid",
                      borderColor: "#D3D3D3",
                      borderRadius: "2px",
                    }}
                  >
                    <CardContent>
                      <Typography sx={{ fontWeight: "600", fontSize: "25px" }}>
                        Companies
                      </Typography>
                      <Divider />
                      {companies.map((item) => (
                        <Box key={item.id} sx={{ marginTop: "30px" }}>
                          <CompanyProfilesCard companyProfile={item} />
                        </Box>
                      ))}
                      <Typography
                        sx={{
                          cursor: "pointer",
                          textAlign: "center",
                          marginTop: "10px",
                          color: "grey",
                          "&:hover": {
                            color: "green",
                          },
                        }}
                        onClick={() => handleFilteredSearch("companies")}
                      >
                        See all companies results
                      </Typography>
                    </CardContent>
                  </Card>
                )}
              </Grid>
              <Grid item xs={3}>
                <SearchRightPanel />
              </Grid>
            </Grid>
          </Box>
        </Box>
      )}
    </>
  );
};

export default withAuth(SearchPage);
