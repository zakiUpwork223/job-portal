// components/CustomDropdown.js
import React from "react";
import MenuItem from "@mui/material/MenuItem";
import Image from "next/image";

const CustomDropdownItem = ({ imageSrc, text, onSelect }) => {
  return (
    <MenuItem onClick={() => onSelect({ imageSrc, text })}>
      <Image
        src={imageSrc}
        alt="dropdown-icon"
        width={25}
        height={25}
        style={{ marginRight: "8px" }}
      />
      {text}
    </MenuItem>
  );
};

export default CustomDropdownItem;
