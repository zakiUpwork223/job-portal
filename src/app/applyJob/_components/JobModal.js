import Button from "@/app/_components/button/Button";
import { Box, Typography,CircularProgress } from "@mui/material";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FaFilePdf } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import pic from "../../_assets/png/profilePicture.png";

import {
  applyJob,
  getMyProfile,
} from "../../../../lib/redux/slices/userSlice/userThunk";

const customStyles = {
  header: {
    padding: "20px 10px",
    borderBottom: "1px solid #ccc",
  },
  contact: {
    padding: "20px 10px",
    borderBottom: "1px solid #ccc",
  },
  profile: {
    width: "50px",
    height: "50px",
  },
  resume: { padding: "20px 10px", borderBottom: "1px solid #ccc" },
  submit: {
    padding: "20px 10px",
  },
};

const JobModal = ({ id, submitButtonClick }) => {
  const [resumeFile, setResumeFile] = useState(null);
  const [formData, setFormData] = useState(null);
  const [userData, setUserData] = useState();
  const [enableButton, setEnableButton] = useState(true);
  const [loading, setLoading] = useState(false); // Loading state
  const dispatch = useDispatch();

  const handleSubmit = () => {
    setLoading(true); // Start loading when submitting

    if (formData) {
      dispatch(applyJob({ id, formData }))
        .unwrap()
        .then(() => {
          toast.success("Applied successfully on Job");
          submitButtonClick();
        })
        .catch(() => {
          setLoading(false); // Stop loading on error
          toast.error("Failed to apply on Job");
        });
    } else {
      setLoading(false); // Stop loading on error
      toast.error("Attach resume first");
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.type === "application/pdf") {
        setResumeFile(file);
        const resumeData = new FormData();
        resumeData.append("resume", file);
        setFormData(resumeData);
      } else {
        toast.error("Please select a PDF file.");
      }
    }
  };

  useEffect(() => {
    dispatch(getMyProfile()).then((res) => setUserData(res.payload));
  }, [dispatch]);

  return (
    <>
      <div style={customStyles.header}>
        <Typography sx={{ fontSize: " 17px" }}>
          Review Your Application
        </Typography>
        <Typography
          sx={{ color: " #515151", fontSize: " 13px", paddingTop: "9px" }}
        >
          The employer will also receive a copy of your profile.
        </Typography>
      </div>
      {console.log("userdata", userData)}
      <div style={customStyles.contact}>
        <Typography sx={{ fontSize: " 17px" }}>Contact Info</Typography>
        <Box sx={{ display: "flex", marginTop: "10px" }}>
          <Image
            src={userData?.profile?.avatar || pic}
            width={152}
            height={152}
            alt="User Profile"
            style={customStyles.profile}
          />
          <Box sx={{ marginLeft: "10px", marginY: "7px" }}>
            {" "}
            <Typography
              sx={{
                fontSize: " 11px",
                color: " #515151",
                fontWeight: "bold",
              }}
            >
              {userData?.firstName}
            </Typography>
            <Typography
              sx={{
                fontSize: " 11px",
                color: " #515151",
                fontWeight: "light",
              }}
            >
              {userData?.bio}
            </Typography>
          </Box>
        </Box>
        <Box sx={{ display: "flex", marginY: "10px" }}>
          <Box sx={{ marginBottom: "5px", marginRight: "100px" }}>
            <Typography
              sx={{
                fontSize: " 12px",
                color: " #515151",
              }}
            >
              Full Name
            </Typography>
            <Typography
              sx={{
                fontSize: " 12px",
                color: " #515151",
              }}
            >
              Phone Country Code
            </Typography>
            <Typography
              sx={{
                fontSize: " 12px",
                color: " #515151",
              }}
            >
              Mobile Phone Number
            </Typography>
            <Typography
              sx={{
                fontSize: " 12px",
                color: " #515151",
              }}
            >
              Email Address
            </Typography>
          </Box>
          <Box sx={{ marginBottom: "5px" }}>
            <Typography
              sx={{
                fontSize: " 12px",
                color: " #515151",
              }}
            >
              {userData?.firstName}
            </Typography>
            <Typography
              sx={{
                fontSize: " 12px",
                color: " #515151",
              }}
            >
              {userData?.mobilePhone.slice(0, 3)}
            </Typography>
            <Typography
              sx={{
                fontSize: " 12px",
                color: " #515151",
              }}
            >
              {userData?.mobilePhone}
            </Typography>
            <Typography
              sx={{
                fontSize: " 12px",
                color: " #515151",
              }}
            >
              {userData?.email}
            </Typography>
          </Box>
        </Box>
      </div>
      <div style={customStyles.resume}>
        <Typography sx={{ fontSize: " 17px", paddingBottom: "15px" }}>
          Resume
        </Typography>
        <form>
          {" "}
          <Box sx={{ display: "flex" }}>
            <label htmlFor="resume-upload">
              <Typography
                sx={{
                  fontSize: " 17px",
                  paddingBottom: "15px",
                  backgroundColor: "var(--bg-green-1)",
                  color: "var(--text-primary-1)",
                  borderRadius: "25px",
                  width: "fit-content",
                  fontSize: "14px",
                  padding: "17px",
                  cursor: "pointer",
                }}
              >
                Attach Resume
              </Typography>
              <input
                accept=".pdf"
                id="resume-upload"
                type="file"
                onChange={handleFileChange}
                style={{ display: "none" }}
              />
            </label>
            <Box sx={{ marginLeft: "3%", marginTop: "1%" }}>
              {" "}
              {resumeFile && (
                <div>
                  <FaFilePdf color="#df213b" size={35} />
                  {resumeFile.name}
                </div>
              )}
            </Box>
          </Box>
        </form>
      </div>
      <div style={customStyles.submit}>
        <Typography
          sx={{ color: " #515151", fontSize: " 13px", paddingTop: "9px" }}
        >
          We will automatically save your answers and resume to pre-fill future
          applications and improve your experience on TDC. You can control this
          in your Application Settings. Learn more
        </Typography>
        <Box display="flex" justifyContent="flex-end">
          {loading ? ( // Show CircularProgress with label while loading is true
            <Box display="flex" alignItems="center">
              <CircularProgress size={24} thickness={4} color="success" style={{ marginRight: "8px" }} />
              <Typography variant="button">Submitting...</Typography>
            </Box>
          ) : (
            <Button
              text="Submit Application"
              disabled={!enableButton}
              color="var(--text-primary-1)"
              backgroundColor="var(--bg-green-1)"
              onClick={handleSubmit}
              borderRadius="40px"
              width="20%"
              fontSize="14px"
            />
          )}
        </Box>

      </div>
    </>
  );
};

export default JobModal;
