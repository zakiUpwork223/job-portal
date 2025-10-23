import { Card, CardContent, Grid, Pagination, Typography } from "@mui/material";
import { Box } from "@mui/system";
import Image from "next/image";
import useStyles from "../styles";

const CompanyList = ({
  totalCompanies,
  companies,
  currentPage,
  handlePageChange,
  handleCompanyClick,
}) => {
  const classes = useStyles();
  return (
    <>
      <Grid container spacing={3}>
        {companies.map((company) => (
          <Grid item key={company.id} xs={12} sm={6} md={3}>
            <Card
              className={classes.companyCard}
              onClick={() => handleCompanyClick(company.id)}
            >
              <CardContent>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <Image
                    width={60}
                    height={60}
                    className={classes.companyLogo}
                    src={company.logo}
                    alt={company.name}
                  />
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <Typography className={classes.companyName} variant="h6">
                    {company.name}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <Typography
                    className={classes.companyIndustry}
                    variant="body2"
                  >
                    {company.industry}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Pagination
        className={classes.pagination}
        count={Math.ceil(parseFloat(totalCompanies) / 12)}
        page={currentPage}
        onChange={handlePageChange}
      />
    </>
  );
};

export default CompanyList;
