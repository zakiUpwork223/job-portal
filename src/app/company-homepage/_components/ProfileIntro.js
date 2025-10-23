"use client";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { useRouter } from "next/navigation";

function ProfileIntro({ companyData }) {
  const router = useRouter();
  const handleWebsiteButton = () => {
    window.open("https://" + companyData.website);
  };
  const handleEditProfileButton = () => {
    router.push("/edit-company-profile");
  };
  return (
    <div>
      <Card sx={{ width: "100%", borderRadius: 3 }}>
        <Card>
          <CardMedia
            sx={{ height: 140, position: "relative" }}
            image="/Rectangle 2428.png"
          >
            <Avatar
              alt="Remy Sharp"
              src={companyData?.logo}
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
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Box sx={{ display: "flex", gap: 5 }}>
              <Typography variant="h5">{companyData?.name}</Typography>

              <Typography sx={{ fontSize: "20px" }}>
                {companyData?.followers?.length} followers
              </Typography>
            </Box>
            <Box sx={{ display: "flex", gap: 3 }}>
              <Box>
                <Button
                  sx={{
                    width: "133px",
                    height: "37px",
                    color: "#016C36",
                    border: "2px solid #016C36",
                    borderRadius: "15px",
                    textTransform: "none",
                    "&:first-letter": {
                      textTransform: "uppercase",
                    },
                  }}
                  onClick={handleWebsiteButton}
                >
                  Visit Website
                </Button>
              </Box>
              <Box>
                <Button
                  sx={{
                    width: "133px",
                    height: "37px",
                    backgroundColor: "#016C36",
                    color: "#FFFDFD",
                    borderRadius: "15px",
                    border: "1px solid #016C36",
                    textTransform: "none",
                    "&:hover": {
                      backgroundColor: "#015326",
                    },
                    "&:active": {
                      backgroundColor: "#003D1D",
                    },
                  }}
                  onClick={handleEditProfileButton}
                >
                  {" "}
                  Edit Profile
                </Button>
              </Box>
            </Box>
          </Box>
          <Box
            sx={{
              marginTop: "25px",
              display: "flex",
              justifyContent: "space-between",
            }}
          ></Box>
        </CardContent>
      </Card>
    </div>
  );
}

export default ProfileIntro;
