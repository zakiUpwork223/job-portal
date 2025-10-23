"use client";
import { Typography, Box } from "@mui/material";
import React, { useState, useRef } from "react";
import Image from "next/image";
import { makeStyles } from "@mui/styles";
import { uploadProfilePic } from "../../../../lib/redux/slices/userSlice/userThunk";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

const useStyles = makeStyles((theme) => ({
  horLine: {
    height: "1px",
    width: "100%",
    background: "#E7E7E7",
  },
  addFileButton: {
    cursor: "pointer",
    margin: "27px",
  },
  fileInput: {
    display: "none",
  },
}));

const AddResume = () => {
  const dispatch = useDispatch();
  const classes = useStyles();
  const fileInputRef = useRef(null);
  const [newFile, setNewFile] = useState(null);
  const [formData, setFormData] = useState(null);

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    console.log("File is", file);
    if (file) {
      if (file.type === "application/pdf") {
        setNewFile(file);
        const resumeData = new FormData();
        resumeData.append("resume", file);
        const response = await dispatch(uploadProfilePic(resumeData))
          .unwrap()
          .then(() => {
            toast.success("File uploaded successfully");
          })
          .catch(() => {
            toast.error("Failed to update resume");
          });
        console.log("Response is ", response);
      } else {
        toast.error("Please select a PDF file.");
      }
    }
  };

  const handleAddFile = () => {
    fileInputRef.current.click();
  };

  return (
    <div>
      <Box
        display={"flex"}
        gap={"31px"}
        width={"100%"}
        alignItems={"center"}
        mb={"30px"}
        mt={6}
      >
        <Typography
          variant="h6"
          sx={{ width: "121px", fontSize: "18px", fontWeight: "600" }}
        >
          ATTACHMENT
        </Typography>
        <div className={classes.horLine}></div>
      </Box>

      <Box
        sx={{
          border: "1px solid #C2C2C2",
          borderRadius: "20px",
          backgroundColor: "#FBFBFB",
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", gap: 2, padding: "20px" }}>
            <Box sx={{ cursor: "pointer" }}>
              <Image
                src="/pdf-file.png"
                alt="pdf-file-uploaded"
                width={44}
                height={55}
              />
            </Box>
            <Box>
              <Typography
                sx={{
                  mt: 2,
                  fontSize: "16px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {newFile ? newFile.name : "Attach File"}
              </Typography>
              <input
                type="file"
                onChange={handleFileChange}
                style={{ display: "none" }}
                ref={fileInputRef}
                accept=".pdf"
              />
            </Box>
          </Box>

          <Box sx={{ cursor: "pointer", mt: 4, mr: 1 }} onClick={handleAddFile}>
            <Image alt="add-file" src="/add-sign.png" width={32} height={32} />
          </Box>
        </Box>
      </Box>
    </div>
  );
};

export default AddResume;
