import * as React from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import AddToPhotosIcon from "@mui/icons-material/AddToPhotos";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import { Box, Card, Button, Grid } from "@mui/material";
import styles from "./AlignItemstList.module.css";
import { useRouter } from "next/navigation";

const AlignItemsList = ({
  jobsData,
  appliedJob,
  expiredJob,
  openModal,
  setJobId,
}) => {
  const router = useRouter();

  const handleJobsPage = () => {
    router.push("/jobs");
  };

  return (
    <Card
      sx={{
        top: "120px",
        borderRadius: "20px",
      }}
    >
      <div sx={{ width: "100%" }}>
        <Box
          sx={{
            display: "flex",
            position: "absolute",
            p: 3,
          }}
        >
          <h3>Jobs</h3>
          {/* <Box sx={{ pl: 21 }}>
            <MoreHorizIcon />
          </Box> */}
        </Box>
      </div>
      <List sx={{ pt: 6 }}>
        {jobsData?.length > 0 &&
          jobsData.map((item, index) => (
            <ListItem key={index} alignItems="flex-start">
              <ListItemAvatar>
                <Avatar src={item?.company?.logo} alt={item?.company?.name} />
              </ListItemAvatar>
              <ListItemText
                sx={{ cursor: "pointer" }}
                onClick={() => {
                  router.push(`/applyJob?jobId=${item?.id}`);
                }}
                primary={
                  <Typography
                    variant="body2"
                    color="text.primary"
                    sx={{
                      fontSize: "12px",
                      fontWeight: "600",
                      marginTop: "5px",
                    }}
                  >
                    {item?.jobTitle}
                  </Typography>
                }
                secondary={
                  <React.Fragment>
                    <Typography
                      component="span"
                      variant="body2"
                      color="text.primary"
                      sx={{ fontSize: "10px" }}
                    >
                      {item?.company?.name}
                    </Typography>
                  </React.Fragment>
                }
              />
              <Box sx={{ fontSize: "4px", mt: "12px" }}>
                <AddToPhotosIcon
                  sx={{ color: "#016B36", cursor: "pointer" }}
                  onClick={() => {
                    setJobId(item?.id);
                    openModal();
                  }}
                />
              </Box>
            </ListItem>
          ))}
      </List>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          marginTop: "10px",
          cursor: "pointer",
          marginBottom: "20px",
        }}
        onClick={handleJobsPage}
      >
        <Typography>See All +</Typography>
      </Box>
    </Card>
  );
};

export default AlignItemsList;
