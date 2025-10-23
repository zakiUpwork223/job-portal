"use client";
import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { getCompanies } from "../../../lib/redux/slices/userSlice/userThunk";
import { Box, Container } from "@mui/system";
import { CircularProgress } from "@mui/material";
import Image from "next/image";
import ProfileIntro from "./_components/ProfileIntro";
import About from "./_components/About";
import Post from "./_components/Post";
import PostCards from "./_components/PostCards";
import errorImage from "../../../public/error.png";
import { withAuth } from "../../../lib/redux/withAuth";

const CompanyHomepage = () => {
  const dispatch = useDispatch();
  const [companies, SetCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const companiesResponse = await dispatch(getCompanies());
        if (companiesResponse?.payload) {
          setLoading(false);
        } else {
          setFailed(true);
          setLoading(false);
        }
        if (companiesResponse?.payload?.length > 0) {
          SetCompanies(companiesResponse?.payload);
        }
      } catch (error) {
        console.log("Error is ", error);
      }
    };
    fetchData();
  }, [dispatch]);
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
            <Image src={errorImage} alt="Failed to load Data" />
          </Box>
        </>
      ) : (
        <div style={{ margin: "auto", width: "70%", marginTop: "80px" }}>
          <ProfileIntro companyData={companies[0]} />
          <About companyData={companies[0]} />
          {/* <br />
          <Post />
          <PostCards /> */}
        </div>
      )}
    </>
  );
};

export default withAuth(CompanyHomepage);