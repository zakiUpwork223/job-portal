"use client";
import React, { useState, useEffect } from "react";
import CompanyProfileCard from "./_components/ProfileCard";
import EditProfileForm from "./_components/EditProfileForm";
import { useDispatch } from "react-redux";
import { getCompanies } from "../../../lib/redux/slices/userSlice/userThunk";
import { updateCompanyProfileData } from "../../../lib/redux/slices/userSlice/userSlice";
import { Box, Container } from "@mui/system";
import { CircularProgress } from "@mui/material";
import Image from "next/image";
import errorImage from "../../../public/error.png";
import { withAuth } from "../../../lib/redux/withAuth";

function EditCompany() {
  const dispatch = useDispatch();
  const [companies, SetCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [getData, setGetData] = useState(false);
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
        dispatch(updateCompanyProfileData(companiesResponse?.payload));
      } catch (error) {
        console.log("Error is ", error);
      }
    };
    fetchData();
  }, [dispatch, getData]);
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
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "20px",
            marginTop: "80px",
          }}
        >
          <div style={{ flex: 1, marginLeft: "10px" }}>
            <CompanyProfileCard
              companyData={companies[0]}
              uploaded={() => setGetData(!getData)}
            />
          </div>
          <div
            style={{
              flex: 3,
              marginLeft: "10px",
              marginRight: "20px",
              marginBottom: "20px",
            }}
          >
            <EditProfileForm companyData={companies[0]} />
          </div>
        </div>
      )}
    </>
  );
}

export default withAuth(EditCompany);
