import { makeStyles } from "@mui/styles";

const useStyles = makeStyles((theme) => ({
  companyCard: {
    cursor: "pointer",
    padding: "2px",
    textAlign: "center",
    borderRadius: "20px",
  },
  companyLogo: {
    borderRadius: "17px",
  },
  companyName: {
    marginTop: "5px",
  },
  companyIndustry: {
    // color: theme.palette.text.secondary,
  },
  companyDetailsCard: {
    marginTop: "5px",
  },
  companyLogoDetails: {
    borderRadius: "20px",
  },
  companyNameDetails: {
    marginTop: "25px",
  },
  companyIndustryDetails: {
    marginTop: "10px",
  },
  followButton: {
    width: "80%",
    marginTop: "25px",
    color: "#016C36",
    borderColor: "#016C36",
    borderRadius: "12px",
  },
  companyInfo: {
    marginTop: "5px",
  },
  divider: {
    marginTop: "10px",
  },
  companyDescription: {
    marginTop: "5px",
  },
  pagination: {
    marginTop: "25px",
    display: "flex",
    justifyContent: "center",
  },
}));

export default useStyles;
