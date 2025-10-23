"use client";
import { useState, useEffect } from "react";
import FilterBar from "../generic-search/_components/FilterBar";
import UserProfileCard from "../generic-search/_components/UserProfileCard";
import SearchRightPanel from "../generic-search/_components/SearchRightPanel";
import { Box, CircularProgress, Grid } from "@mui/material";
import { Card } from "@material-ui/core";
import { CardContent } from "@mui/material";
import { useDispatch } from "react-redux";
import {
  filteredSearch,
  getConnectedUsers,
  getConnectionRequests,
  getSentConnectionRequests,
} from "../../../lib/redux/slices/userSlice/userThunk";
import { useSearchParams } from "next/navigation";
import JobsListCard from "../generic-search/_components/JobsListCard";
import CompanyProfilesCard from "../generic-search/_components/CompanyProfilesCard";
import { withAuth } from "../../../lib/redux/withAuth";
import CustomPagination from "../_components/pagination/CustomPagination";
import { Container } from "@mui/system";
import Image from "next/image";

const FilteredSearchPage = () => {
  const dispatch = useDispatch();
  const params = useSearchParams();
  const [currentPage, setCurrentPage] = useState(1); // State to track current page
  const [totalPages, setTotalPage] = useState(undefined);
  const [jobs, setJobs] = useState([]);
  const [userProfiles, setUserProfiles] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [getData, setGetData] = useState(false);
  const [sentRequests, setSentRequests] = useState([]);
  const [connectionRequests, setConnectionRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const filter = params.get("filter");
  const searchText = params.get("searchText");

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
        let searchTextObject = {
          text: searchText,
          user: filter === "people",
          job: filter === "jobs",
          company: filter === "companies",
        };

        const response = await dispatch(
          filteredSearch({
            page: currentPage,
            limit: 5,
            searchData: searchTextObject,
          })
        );

        setTotalPage(Math.ceil(response.payload.count / 5));
        if (filter === "people") setUserProfiles(response?.payload?.data);
        else if (filter === "jobs") setJobs(response?.payload?.data);
        else if (filter === "companies") setCompanies(response?.payload?.data);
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
  }, [filter, searchText, currentPage, getData, dispatch]);

  const handlePageChange = (value) => {
    setCurrentPage(value);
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
        <Box sx={{ marginTop: "65px" }}>
          <FilterBar />
          <Box sx={{ maxWidth: "1200px", margin: "auto", marginTop: "20px" }}>
            <Grid container spacing={3}>
              <Grid item xs={9}>
                <Card
                  style={{
                    border: "0.02px solid",
                    borderColor: "#D3D3D3",
                    borderRadius: "2px",
                  }}
                >
                  <CardContent>
                    {userProfiles?.length > 0 &&
                      userProfiles?.map((item) => (
                        <Box key={item.id} sx={{ marginTop: "30px" }}>
                          <UserProfileCard
                            userProfile={item}
                            sentRequests={sentRequests}
                            connectionRequests={connectionRequests}
                            setGetData={() => setGetData(!getData)}
                          />
                        </Box>
                      ))}
                    {jobs?.length > 0 &&
                      jobs?.map((item) => (
                        <Box key={item.id} sx={{ marginTop: "30px" }}>
                          <JobsListCard userProfile={item} />
                        </Box>
                      ))}
                    {companies?.length > 0 &&
                      companies?.map((item) => (
                        <Box key={item.id} sx={{ marginTop: "30px" }}>
                          <CompanyProfilesCard userProfile={item} />
                        </Box>
                      ))}
                    <Box paddingTop={"10px"}>
                      <CustomPagination
                        count={totalPages}
                        onChange={handlePageChange}
                        currentPage={currentPage}
                      />
                    </Box>
                  </CardContent>
                </Card>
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

export default withAuth(FilteredSearchPage);
