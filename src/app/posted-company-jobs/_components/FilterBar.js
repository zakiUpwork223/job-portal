"use client";
// import BoxSVG from "@/app/_assets/svg/box-icon.svg";
// import List from "@/app/_assets/svg/list-icon.svg";
import { Box, Typography } from "@mui/material";
// import Image from "next/image";
import { useState } from "react";
// import styles from "../CompanyJobs.module.css";
import SingleChoiceSelector from "./SingleChoiceSelector";

const options = ["Full Time", "Hourly", "All"];

const FilterBar = ({ jobsCount, onChange }) => {
  const [selectedOption, setSelectedOption] = useState("All");
  // const [salaryChecked, setSalaryChecked] = useState(false);
  // const [detailsChecked, setDetailsChecked] = useState(false);

  // const handleSalaryToggle = () => {
  //   setSalaryChecked(!salaryChecked);
  // };

  // const handleDetailsToggle = () => {
  //   setDetailsChecked(!detailsChecked);
  // };
  const handleChange = (value) => {
    setSelectedOption(value);
    onChange(value);
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        marginTop: "30px",
        marginLeft: "70px",
        marginRight: "70px",
      }}
    >
      <Typography>{`Showing ${jobsCount} Job results`}</Typography>

      <Box sx={{ marginRight: "450px" }}>
        <SingleChoiceSelector
          options={options}
          onSelectionChange={(value) => handleChange(value)}
        />
      </Box>
    </Box>
  );
};

export default FilterBar;
