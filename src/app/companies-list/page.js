"use client";
import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { Grid, Container, CssBaseline, Paper } from "@mui/material";
import CompanyList from "./_components/CompanyList";
import CompanyDetails from "./_components/CompanyDetails";
import tdc from "../_assets/png/tdc-logo.jpeg";
import { Box } from "@mui/system";
import SearchBar from "./_components/SearchBar";
import CompNav from "./_components/CompNav";
import { getCompanies } from "../../../lib/redux/slices/userSlice/userThunk";
import { withAuth } from "../../../lib/redux/withAuth";

const companies = [
  {
    id: 1,
    name: "Company A",
    logo: tdc,
    industry: "Technology",
    employees: "80-100",
    reviews: 4.5,
    location: "New York, USA",
    description:
      "Company A is a leading technology company.Company A is a leading technology company.Company A is a leading technology company.",
    vacancies: 15,
  },
  {
    id: 2,
    name: "Company B",
    logo: tdc,
    industry: "Finance",
    employees: 750,
    reviews: 150,
    location: "London, UK",
    description: "Company B is a financial services firm...",
    vacancies: 5,
  },
  {
    id: 3,
    name: "Company C",
    logo: tdc,
    industry: "Healthcare",
    employees: 1200,
    reviews: 300,
    location: "San Francisco, USA",
    description: "Company C specializes in healthcare solutions...",
    vacancies: 5,
  },
  {
    id: 4,
    name: "Company D",
    logo: tdc,
    industry: "Retail",
    employees: 500,
    reviews: 100,
    location: "Los Angeles, USA",
    description: "Company D is a retail giant...",
    vacancies: 5,
  },
  {
    id: 5,
    name: "Company E",
    logo: tdc,
    industry: "Manufacturing",
    employees: 800,
    reviews: 200,
    location: "Berlin, Germany",
    description: "Company E is a manufacturing company...",
    vacancies: 5,
  },
  {
    id: 6,
    name: "Company F",
    logo: tdc,
    industry: "Education",
    employees: 600,
    reviews: 120,
    location: "Sydney, Australia",
    description: "Company F is an educational institution...",
    vacancies: 5,
  },
  {
    id: 7,
    name: "Company G",
    logo: tdc,
    industry: "Entertainment",
    employees: 900,
    reviews: 180,
    location: "Los Angeles, USA",
    description: "Company G is a major entertainment company...",
    vacancies: 5,
  },
  {
    id: 8,
    name: "Company H",
    logo: tdc,
    industry: "Telecommunications",
    employees: 1100,
    reviews: 220,
    location: "New York, USA",
    description: "Company H is a telecom giant...",
    vacancies: 5,
  },
  {
    id: 9,
    name: "Company I",
    logo: tdc,
    industry: "Automotive",
    employees: 1300,
    reviews: 260,
    location: "Tokyo, Japan",
    description: "Company I is an automotive manufacturer...",
    vacancies: 5,
  },
  {
    id: 10,
    name: "Company J",
    logo: tdc,
    industry: "Hospitality",
    employees: 700,
    reviews: 140,
    location: "Paris, France",
    description: "Company J is a hospitality company...",
    vacancies: 5,
  },
  {
    id: 11,
    name: "Company K",
    logo: tdc,
    industry: "Aerospace",
    employees: 950,
    reviews: 190,
    location: "Washington, USA",
    description: "Company K specializes in aerospace engineering...",
    vacancies: 5,
  },
  {
    id: 12,
    name: "Company L",
    logo: tdc,
    industry: "Energy",
    employees: 850,
    reviews: 170,
    location: "Houston, USA",
    description: "Company L is an energy corporation...",
    vacancies: 5,
  },
  {
    id: 13,
    name: "Company M",
    logo: tdc,
    industry: "Food & Beverage",
    employees: 750,
    reviews: 150,
    location: "Rome, Italy",
    description: "Company M is a food and beverage company...",
    vacancies: 5,
  },
  {
    id: 14,
    name: "Company N",
    logo: tdc,
    industry: "Pharmaceuticals",
    employees: 1250,
    reviews: 250,
    location: "Mumbai, India",
    description: "Company N specializes in pharmaceuticals...",
    vacancies: 5,
  },
  {
    id: 15,
    name: "Company O",
    logo: tdc,
    industry: "E-commerce",
    employees: 800,
    reviews: 160,
    location: "Seattle, USA",
    description: "Company O is an e-commerce giant...",
    vacancies: 5,
  },
];

const CompaniesList = () => {
  const dispatch = useDispatch();

  // const [companies, setCompanies] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 12; // Adjust the number of items per page as needed
  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const response = await dispatch(getCompanies());
  //       console.log("Server Response", response);
  //       // const fullName = response?.payload?.firstName || "";
  //       // const middleName = response?.payload?.middleName || "";
  //       // const lastName = response?.payload?.lastName || "";
  //       // const newProfile = {
  //       //   name: `${fullName}${fullName && middleName ? " " : ""}${middleName}${
  //       //     (fullName || middleName) && lastName ? " " : ""
  //       //   }${lastName}`,
  //       //   designation: response?.payload?.designation,
  //       //   phone: response?.payload?.mobilePhone,
  //       //   email: response?.payload?.email,
  //       //   avatar: response?.payload?.profile?.avatar,
  //       // };
  //       setCompanies(response?.payload);
  //     } catch (error) {}
  //   };
  //   fetchData();
  // }, [dispatch]);

  const handleCompanyClick = (companyId) => {
    const company = companies.find((c) => c.id === companyId);
    setSelectedCompany(company);
  };

  const handleCompanyCloseClick = () => {
    setSelectedCompany(null);
  };

  const handlePageChange = (event, page) => {
    setCurrentPage(page);
  };

  const paginatedCompanies = companies.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <>
      <Box
        sx={{ backgroundColor: "#F4F4F4", height: "100%", marginTop: "56px" }}
      >
        <Container>
          <Grid container spacing={7}>
            {/* <Grid item xs={8}>
              <SearchBar />
            </Grid> */}
            <Grid item xs={8}>
              {/* <CompNav /> */}
              <CompanyList
                totalCompanies={companies.length}
                companies={paginatedCompanies}
                currentPage={currentPage}
                handleCompanyClick={handleCompanyClick}
                handlePageChange={handlePageChange}
              />
            </Grid>
            <Grid
              item
              xs={4}
              sx={{
                paddingTop: "-10px",
                marginTop: "-110px",
              }}
              id="hello"
            >
              {selectedCompany && (
                <CompanyDetails
                  company={selectedCompany}
                  closeHandler={handleCompanyCloseClick}
                />
              )}
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
};

export default withAuth(CompaniesList);
