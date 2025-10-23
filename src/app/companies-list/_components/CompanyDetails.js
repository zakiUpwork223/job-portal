import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Divider,
} from "@mui/material";
import Image from "next/image";
import useStyles from "../styles";
import employeesIcon from "../../_assets/png/employees.png";
import reviewsIcon from "../../_assets/png/reviews.png";
import locationIcon from "../../_assets/png/location-grey.png";
import CloseIcon from "@mui/icons-material/Close";

const CompanyDetails = ({ company, closeHandler }) => {
  const classes = useStyles();
  return (
    <Card
      sx={{
        width: "350px",
        height: "84%",
        marginTop: "55px",
        position: "absolute",
        right: 80,
        top: 50,
      }}
      className={classes.companyDetailsCard}
    >
      <CardContent>
        <CloseIcon
          sx={{ float: "right", cursor: "pointer" }}
          onClick={closeHandler}
        />
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            marginTop: "20px",
            marginLeft: "15px",
          }}
        >
          <Image
            width={120}
            height={120}
            src={company.logo}
            alt={company.name}
            className={classes.companyLogoDetails}
          />
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            marginTop: "10px",
          }}
        >
          <Typography variant="h5" className={classes.companyNameDetails}>
            {company.name}
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            marginTop: "10px",
          }}
        >
          <Typography
            variant="body2"
            className={classes.companyIndustryDetails}
          >
            {company.industry}
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            marginTop: "20px",
          }}
        >
          <Button
            fullWidth
            variant="outlined"
            color="primary"
            className={classes.followButton}
          >
            + Follow
          </Button>
        </Box>
        <Box sx={{ display: "flex", marginTop: "25px" }}>
          <Box sx={{ display: "flex" }}>
            <Image
              style={{ marginTop: "7px" }}
              height={35}
              width={35}
              src={employeesIcon}
              alt="Employees"
            />
            <Box sx={{ marginLeft: "15px" }}>
              <Typography className={classes.companyInfo}>
                {company.employees}
              </Typography>
              <Typography sx={{ color: "#AEAEAE", fontSize: "10px" }}>
                Employees
              </Typography>
            </Box>
          </Box>
          <Box sx={{ marginLeft: "70px", display: "flex" }}>
            <Image
              style={{ marginTop: "7px" }}
              height={35}
              width={35}
              src={reviewsIcon}
              alt="Employees"
            />
            <Box sx={{ marginLeft: "15px" }}>
              <Typography className={classes.companyInfo}>
                {company.reviews}
              </Typography>
              <Typography sx={{ color: "#AEAEAE", fontSize: "10px" }}>
                Reviews
              </Typography>
            </Box>
          </Box>
        </Box>
        <Box sx={{ marginTop: "15px", display: "flex" }}>
          <Image
            style={{ marginTop: "7px" }}
            height={35}
            width={35}
            src={locationIcon}
            alt="Employees"
          />
          <Box sx={{ marginLeft: "15px" }}>
            <Typography className={classes.companyInfo}>
              {company.location}
            </Typography>
            <Typography sx={{ color: "#AEAEAE", fontSize: "10px" }}>
              Location
            </Typography>
          </Box>
        </Box>
        <Divider sx={{ marginTop: "20px" }} />
        <Typography
          sx={{ marginTop: "20px", fontWeight: "600", fontSize: "15px" }}
        >
          About Company
        </Typography>
        <Typography sx={{ width: "100%" }}>{company.description}</Typography>
        <Box
          sx={{
            marginTop: "40px",
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Button
            sx={{
              height: "40px",
              width: "150px",
              fontSize: "15px",
            }}
            variant="contained"
          >
            {company.vacancies} Vacancy
          </Button>
          <Button
            sx={{
              height: "40px",
              width: "150px",
              fontSize: "15px",
            }}
            variant="contained"
            color="primary"
          >
            More Details
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default CompanyDetails;
