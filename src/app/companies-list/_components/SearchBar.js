"use client";
import React, { useState } from "react";
import {
  Container,
  Paper,
  InputBase,
  Button,
  Divider,
  Select,
  MenuItem,
} from "@mui/material";
import Image from "next/image";
import filterBtn from "../../_assets/png/btnFilter.png";
import findBtn from "../../_assets/png/btnSearch.png";
import LocationOnIcon from "@mui/icons-material/LocationOn";

const SearchBar = () => {
  const countries = ["London", "England", "KSA", "Pakistan", "USA"]; // Include "London, England"
  const [selectedCountry, setSelectedCountry] = useState("London, England");

  const handleCountryChange = (event) => {
    setSelectedCountry(event.target.value);
  };

  const handleSearch = () => {
    // Add your search logic here
  };

  const handleFilter = () => {
    // Add your filter logic here
  };

  return (
    <Container maxWidth="lg">
      <Paper
        component="form"
        sx={{
          display: "flex",
          alignItems: "center",
          borderRadius: "20px",
          width: "auto",
          height: "70px",
          marginTop: "25px",
          p: "15px",
        }}
      >
        <LocationOnIcon sx={{ color: "green" }} />
        <Select
          value={selectedCountry}
          onChange={handleCountryChange}
          sx={{
            marginLeft: "15px",
            p: "10px",
            height: "50px",
            width: "140px",
            outline: "none",
            border: "none",
          }}
        >
          {countries.map((country) => (
            <MenuItem key={country} value={country}>
              {country}
            </MenuItem>
          ))}
        </Select>
        <Divider sx={{ marginLeft: "5px" }} orientation="vertical" flexItem />
        <InputBase
          placeholder="Search by Title, Company or any jobs keyword..."
          sx={{ ml: 2, flex: 1 }}
        />
        <Button onClick={handleFilter}>
          <Image width={100} height={40} src={filterBtn} alt="Filter" />
        </Button>
        <Button onClick={handleSearch}>
          <Image width={100} height={40} src={findBtn} alt="Find" />
        </Button>
      </Paper>
    </Container>
  );
};

export default SearchBar;
