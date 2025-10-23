import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { Divider } from "@mui/material";

const CompanyAbout = ({ companyData }) => {
  return (
    <Box>
      <Card sx={{ mt: 4, boxShadow: 3, borderRadius: 2 }}>
        <CardContent sx={{ p: 0 }}>
          <Box sx={{ height: "50px" }}>
            <Typography
              sx={{
                fontWeight: "600",
                fontSize: "20px",
                color: "#1E293B",
                pt: 2,
                pl: 1.5,
              }}
            >
              About
            </Typography>
          </Box>
          <Divider />
          <Typography sx={{ padding: "10px", mt: "10px" }}>
            {companyData?.tagLine}
          </Typography>

          <Box
            sx={{
              display: "flex",
              ml: "20px",
              mt: "30px",
              mr: "20px",
              justifyContent: "space-between",
            }}
          >
            <Box>
              <Typography
                color="text.primary"
                sx={{ fontSize: "10.693px", fontWeight: "600" }}
              >
                EMAIL
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ fontSize: "12.476px", mt: 1 }}
              >
                {companyData?.email}
              </Typography>
            </Box>
            <Box>
              <Typography
                color="text.primary"
                sx={{ fontSize: "10.693px", fontWeight: "600" }}
              >
                LOCATION
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ fontSize: "12.476px", mt: 1 }}
              >
                Lahore, Pakistan
              </Typography>
            </Box>
            <Box>
              <Typography
                color="text.primary"
                sx={{ fontSize: "10.693px", fontWeight: "600" }}
              >
                COMPANY SIZE
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ fontSize: "12.476px", mt: 1 }}
              >
                {companyData?.organizationSize} Employees
              </Typography>
            </Box>
            <Box>
              <Typography
                color="text.primary"
                sx={{ fontSize: "10.693px", fontWeight: "600" }}
              >
                INDUSTRY
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ fontSize: "12.476px", mt: 1 }}
              >
                {companyData?.industry}
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};
export default CompanyAbout;
