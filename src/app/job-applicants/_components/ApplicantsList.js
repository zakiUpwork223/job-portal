"use client";
import React, { useState } from "react";
import { FaFileDownload } from "react-icons/fa";
import { Typography, IconButton, Box } from "@mui/material";
import Avatar from "@mui/material/Avatar";
import { ExpandMore as ExpandMoreIcon } from "@mui/icons-material";

const ApplicantsList = ({ applicant }) => {
  const [expanded, setExpanded] = useState(false);

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  // const handleDownloadResume = () => {
  // };

  return (
    <Box
      sx={{
        width: "100%",
        height: "auto",
        borderRadius: "20px",
        marginTop: "40px",
        backgroundColor: "#fff",
      }}
    >
      <Box
        sx={{
          display: "flex",
          padding: "20px",
        }}
      >
        <Avatar
          src={applicant.avatar}
          alt="Profile Picture"
          sx={{
            width: 60,
            height: 60,
            justifyContent: "center",
            textAlign: "center",
            alignItems: "center",
          }}
        />
        <Box sx={{ marginLeft: "20px" }}>
          <Typography sx={{ fontSize: "25px", fontWeight: "500" }}>
            {applicant.name}
          </Typography>
          <Typography sx={{ fontSize: "18px", fontWeight: "400" }}>
            {applicant.headTitle}
          </Typography>
        </Box>

        <Box sx={{ display: "flex", position: "absolute", right: 70 }}>
          <Typography>
            {(() => {
              const dateObject = new Date(applicant.appliedDate);
              const year = dateObject.getFullYear();
              const month = (dateObject.getMonth() + 1)
                .toString()
                .padStart(2, "0");
              const day = dateObject.getDate().toString().padStart(2, "0");
              const formattedDate = `${year}-${month}-${day}`;
              return <p>{formattedDate},</p>;
            })()}
          </Typography>
          <Typography>
            {(() => {
              const date = new Date(applicant.appliedDate);
              date.setHours(date.getHours() + 5);
              const hours = date.getUTCHours();
              const minutes = date.getUTCMinutes();
              const formattedTime = `${hours
                .toString()
                .padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`;
              return <p>{formattedTime}</p>;
            })()}
          </Typography>
        </Box>
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "end",
          marginRight: "30px",
        }}
      >
        <IconButton onClick={handleExpandClick}>
          <ExpandMoreIcon
            style={{ transform: expanded ? "rotate(180deg)" : "rotate(0deg)" }}
          />
        </IconButton>
      </Box>
      {expanded && (
        <Box sx={{ padding: "20px", marginLeft: "10px" }}>
          <Typography variant="body2">{applicant.bio}</Typography>
          <a
            href={applicant.resume}
            target="_blank"
            // onClick={handleDownloadResume}
            style={{ display: "block", marginTop: "1rem" }}
          >
            <FaFileDownload /> Download Resume
          </a>
        </Box>
      )}
    </Box>
  );
};

export default ApplicantsList;
