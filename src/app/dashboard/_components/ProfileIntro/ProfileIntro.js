"use client";
import SchoolIcon from "@mui/icons-material/School";
import WorkIcon from "@mui/icons-material/Work";
import Avatar from "@mui/material/Avatar";
import Image from "next/image";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
const lizardData = [
  {
    name: "Paul Walker",
    title: "Graphic Designer At TDC",
    subheading: "Skills",
    adob: "Adobe Photoshope",
    adobxd: "Adobe XD",
    description: "Pakistan",
    describe: "Contact info",
    bio: "Experience Senior Designer  The Dev Corporate · Full-time",
    detail: "Education IUB Bahawalnagar New campus",
    image: "png/profile-dp.png",
  },
];

function LizardCards({ profileData }) {
  return (
    <div>
      {lizardData.map((lizard, index) => (
        <Card
          key={index}
          sx={{ maxWidth: 1600, minHeight: 270.22, borderRadius: 3 }}
        >
          <Card>
            <CardMedia
              sx={{ height: 140, position: "relative" }}
              image={profileData.cover || lizard.image}
              title={profileData.headTitle}
            >
              <Avatar
                alt="SPPC"
                src={profileData.profilePic}
                sx={{
                  position: "absolute",
                  alignItems: "flex-start",
                  marginTop: "3px",
                  marginLeft: "3px",
                  width: 135,
                  height: 135,
                }}
              />
            </CardMedia>
          </Card>
          <CardContent>
            <Typography variant="h4">{profileData.name}</Typography>

            <Typography sx={{ fontSize: "14px", marginTop: "3px" }}>
              {profileData.headTitle}
            </Typography>
            <Box
              sx={{
                marginTop: "25px",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              {profileData?.workExperience?.length > 0 && (
                <Typography sx={{ display: "flex" }}>
                  <WorkIcon
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      color: " #016B36",
                      mr: 1,
                    }}
                  />
                  {`${
                    profileData?.workExperience[
                      profileData?.workExperience?.length - 1
                    ]?.jobTitle
                  } ${
                    profileData?.workExperience[
                      profileData?.workExperience?.length - 1
                    ]?.companyName || ""
                  } ${
                    profileData?.workExperience[
                      profileData?.workExperience?.length - 1
                    ]?.jobType
                  }`}
                </Typography>
              )}

              {profileData?.education?.length > 0 && (
                <Typography
                  sx={{
                    display: "flex",
                  }}
                >
                  <SchoolIcon
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      color: " #016B36",
                      mr: 1,
                    }}
                  />
                  {`${profileData?.education[0]?.degree} ${
                    profileData?.education[0]?.institute || ""
                  }`}
                </Typography>
              )}
            </Box>

            {/* <Typography variant="body2" color="green" gutterBottomvariant="h6">
              {lizard.describe}
              <Button
                sx={{
                  width: "88px",
                  height: "30px",
                  borderRadius: "18.5px",
                  borderColor: "grey", // Set the outline color to grey
                  marginLeft: "16px",
                  color: "#ABABAB",
                  border: "1px solid #ABABAB ",
                }}
              >
                More
              </Button>
            </Typography> */}

            {/* Paste Content here */}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default LizardCards;
