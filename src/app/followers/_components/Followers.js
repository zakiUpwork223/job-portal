"use client";
import React, { useState } from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import { Divider, Avatar, Button } from "@mui/material";
import UnfollowModal from "./UnfollowModal";

const followingdata = [
  {
    name: "Jitu Chauhan",
    profileImage: "/Elp-1.png",
    profileDescription:
      "HR || Technical Recruiter || Employer Branding || Hiring Tech Talent",
    location: "Ahmedabad, India",
    connection: "2nd degree connection",
  },
  {
    name: "Haseeb Khawaja",
    profileImage: "/Elp-2.png",
    profileDescription:
      "Solving Real World Problems | Entrepreneur | Growth Specialist | Customer success specialist",
    location: "Lahore District",
  },
  {
    name: "Haseeb Sohail",
    profileImage: "/Elp-3.png",
    profileDescription:
      "Technical Lead | Team Lead | Javascript Developer | Senior Software Engineer",
    location: "Lahore",
  },
  {
    name: "Pouria Ganji",
    profileImage: "/image 271.png",
    profileDescription:
      "Technical Lead | Team Lead | Javascript Developer | Senior Software Engineer",
    location: "Lahore",
  },
  {
    name: "Shahryar Dorostkar",
    profileImage: "/image 271 (1).png",
    profileDescription:
      "Technical Lead | Team Lead | Javascript Developer | Senior Software Engineer",
    location: "Lahore",
  },
  {
    name: "reza tashakor",
    profileImage: "/image 271 (2).png",
    profileDescription:
      "Technical Lead | Team Lead | Javascript Developer | Senior Software Engineer",
    location: "Lahore",
  },
];

const followersdata = [
  {
    name: "Layba Tariq",
    profileImage: "/Ellipse 38 (1).png",
    profileDescription:
      "HR || Technical Recruiter || Employer Branding || Hiring Tech Talent",
    location: "Ahmedabad, India",
    connection: "2nd degree connection",
  },
  {
    name: "Momina Kayani",
    profileImage: "/image 271 (3).png",
    profileDescription:
      "Solving Real World Problems | Entrepreneur | Growth Specialist | Customer success specialist",
    location: "Lahore District",
  },
  {
    name: "Haleema Saeed",
    profileImage: "/image 271 (4).png",
    profileDescription:
      "Technical Lead | Team Lead | Javascript Developer | Senior Software Engineer",
    location: "Lahore",
  },
  {
    name: "Mishal Zehra",
    profileImage: "/image 271 (5).png",
    profileDescription:
      "Technical Lead | Team Lead | Javascript Developer | Senior Software Engineer",
    location: "Lahore",
  },
  {
    name: "Sana Hussain Khan",
    profileImage: "/image 271 (6).png",
    profileDescription:
      "Technical Lead | Team Lead | Javascript Developer | Senior Software Engineer",
    location: "Lahore",
  },
  {
    name: "Iqra Kanwal",
    profileImage: "/image 271 (7).png",
    profileDescription:
      "Technical Lead | Team Lead | Javascript Developer | Senior Software Engineer",
    location: "Lahore",
  },
];

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function BasicTabs() {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <Card sx={{ borderRadius: "12px" }}>
      <Typography sx={{ fontSize: "19px", fontWeight: 600, margin: 2 }}>
        Paul’s Network
      </Typography>
      <Divider />
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab label="Following" {...a11yProps(0)} />
          <Tab label="Followers" {...a11yProps(1)} />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        {followingdata.map((item, index) => (
          <React.Fragment key={index}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                padding: 2,
              }}
            >
              <Box sx={{ display: "flex", gap: 2 }}>
                <Box>
                  <Avatar
                    src={item.profileImage}
                    alt={item.name}
                    sx={{ width: "108px", height: "109px" }}
                  />
                </Box>
                <Box>
                  <Typography sx={{ fontSize: "16px", fontWeight: 600 }}>
                    {item.name}
                  </Typography>
                  <Typography>
                    View {item.name}
                    {"'"}s profile
                  </Typography>
                  <Typography>{item.connection}</Typography>
                  <Typography>{item.profileDescription}</Typography>
                  <Typography>{item.location}</Typography>
                </Box>
              </Box>
              <Box>
                <UnfollowModal
                  onOpen={isModalOpen}
                  onClose={handleCloseModal}
                />{" "}
              </Box>
            </Box>
            {index !== followingdata.length - 1 && <Divider />}
          </React.Fragment>
        ))}
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        {followersdata.map((item, index) => (
          <React.Fragment key={index}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                padding: 2,
              }}
            >
              <Box sx={{ display: "flex", gap: 2 }}>
                <Box>
                  <Avatar
                    src={item.profileImage}
                    alt={item.name}
                    sx={{ width: "108px", height: "109px" }}
                  />
                </Box>
                <Box>
                  <Typography sx={{ fontSize: "16px", fontWeight: 600 }}>
                    {item.name}
                  </Typography>
                  <Typography>
                    View {item.name}
                    {"'"}s profile
                  </Typography>
                  <Typography>{item.connection}</Typography>
                  <Typography>{item.profileDescription}</Typography>
                  <Typography>{item.location}</Typography>
                </Box>
              </Box>
              <Box>
                <Button
                  sx={{
                    color: "#016C36",
                    backgroundColor: "#FFFFFF",
                    width: "134px",
                    border: "1px solid #016C36",
                    borderRadius: "12px",
                    fontSize: "13px",
                    mt: 3,
                    textTransform: "none",
                    "&:first-letter": {
                      textTransform: "uppercase",
                    },
                  }}
                >
                  Following
                </Button>
              </Box>
            </Box>
            {index !== followersdata.length - 1 && <Divider />}
          </React.Fragment>
        ))}
      </CustomTabPanel>
    </Card>
  );
}
