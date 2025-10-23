"use client";
import { Box } from "@mui/material";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import { useState } from "react";

const SingleChoiceSelector = ({ options, onSelectionChange }) => {
  const [selectedOption, setSelectedOption] = useState("All");

  const handleSelectionChange = (e) => {
    setSelectedOption(e.target.value);
    onSelectionChange(e.target.value);
  };
  return (
    <RadioGroup value={selectedOption} onChange={handleSelectionChange}>
      <Box sx={{ display: "flex" }}>
        {options.map((option) => (
          <FormControlLabel
            key={option}
            value={option}
            control={<Radio />}
            label={option}
          />
        ))}
      </Box>
    </RadioGroup>
  );
};

export default SingleChoiceSelector;
