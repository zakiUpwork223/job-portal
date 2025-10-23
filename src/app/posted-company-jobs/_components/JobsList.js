"use client";
import {
  Button,
  FormControl,
  MenuItem,
  Pagination,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useEffect, useState } from "react";
// import MoreVertIcon from "@mui/icons-material/MoreVert";
import { makeStyles } from "@mui/styles";
// import CustomCheckbox from "./CustomCheckbox";
import { Box } from "@mui/system";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { updateJob } from "../../../../lib/redux/slices/userSlice/userThunk";

const useStyles = makeStyles((theme) => ({
  tableContainer: {
    maxWidth: "95%",
    marginTop: "10px",
    borderRadius: "25px",
  },
  tableCell: {
    borderBottom: "1px solid #e0e0e0",
    "&:first-child": {
      paddingLeft: 0,
    },
  },
  active: {
    backgroundColor: "#2BC155",
    borderRadius: "25px",
  },
  inactive: {
    borderRadius: "25px",
    border: "1px solid #FF9548",
  },
  onHold: {
    borderRadius: "25px",
    border: "1px solid #FF9548",
  },
  completed: {},

  pending: {
    borderRadius: "25px",
    border: "1px solid #B1B1B1",
  },
}));
const initialStatusValues = [
  "ACTIVE",
  "INACTIVE",
  "DELETE",
];

const JobsList = ({ jobs, statusChange, pageChange, count }) => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const router = useRouter();
  const [selectedOptions, setSelectedOptions] = useState(
    initialStatusValues.map(() => "ACTIVE")
  );

  const [jobsCount, setJobsCount] = useState(jobs?.length);
  const [page, setPage] = useState(1);

  const handleViewApplicantsClick = (jobId) => {
    router.push(`/job-applicants?jobId=${jobId}`);
  };

  const handlePageChange = (event, value) => {
    setPage(value);
    pageChange(value);
  };

  useEffect(() => {
    setJobsCount(count);
  }, [count]);

  const handleChange = (event, index) => {
    const newSelectedOptions = [...selectedOptions];
    newSelectedOptions[index] = event.target.value;
    setSelectedOptions(newSelectedOptions);
    const newJobData = {
      jobTitle: jobs[index].jobTitle,
      companyId: jobs[index].companyId,
      jobType: jobs[index].jobType,
      workplaceType: jobs[index].workplaceType,
      endTime: jobs[index].endTime,
      location: jobs[index].location,
      skills: jobs[index].skills,
      payRate: jobs[index].salary,
      minExperience: jobs[index].minExperience,
      maxExperience: jobs[index].maxExperience,
      description: jobs[index].jobDescription,
      jobStatus: event.target.value,
    };
    const jobId = jobs[index].id;
    dispatch(updateJob({ newJobData, jobId }))
      .unwrap()
      .then(() => {
        toast.success("Job status updated successfully");
        statusChange();
      })
      .catch(() => toast.error("Failed to update job status"));
  };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
        }}
      >
        <TableContainer className={classes.tableContainer} component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                {/* <TableCell>
                  <Box sx={{ marginLeft: "15px" }}>
                    <CustomCheckbox />
                  </Box>
                </TableCell> */}
                <TableCell style={{ fontWeight: "bold" }}>
                  <Box sx={{ marginLeft: "15px" }}>Position</Box>
                </TableCell>
                {/* <TableCell style={{ fontWeight: "bold" }}>ID</TableCell> */}
                <TableCell style={{ fontWeight: "bold" }}>
                  Date Posted
                </TableCell>
                <TableCell style={{ fontWeight: "bold" }}>
                  <Box sx={{ marginLeft: "20px" }}> Company</Box>
                </TableCell>
                <TableCell style={{ fontWeight: "bold" }}>Type</TableCell>
                <TableCell style={{ fontWeight: "bold" }}>
                  Total Applicants
                </TableCell>
                {/* <TableCell style={{ fontWeight: "bold" }}>Contact</TableCell> */}
                <TableCell style={{ fontWeight: "bold" }}>
                  <Box sx={{ marginLeft: "25px" }}> Status</Box>
                </TableCell>
                <TableCell style={{ fontWeight: "bold" }}>
                  <Box sx={{ marginLeft: "15px" }}>View Applicants</Box>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {jobs?.length > 0 &&
                jobs.map((job, index) => (
                  <TableRow key={job.id}>
                    {/* <TableCell className={classes.tableCell}>
                    <Box sx={{ marginLeft: "32px" }}>
                      <CustomCheckbox />
                    </Box>
                  </TableCell> */}
                    {/* <TableCell className={classes.tableCell}>
                    {`#${job.id}`}
                  </TableCell> */}
                    <TableCell className={classes.tableCell}>
                      <Box sx={{ marginLeft: "15px" }}> {job.jobTitle}</Box>
                    </TableCell>
                    <TableCell className={classes.tableCell}>
                      {(() => {
                        const dateObject = new Date(job.datePosted);
                        const year = dateObject.getFullYear();
                        const month = (dateObject.getMonth() + 1)
                          .toString()
                          .padStart(2, "0"); // Months are zero-based
                        const day = dateObject
                          .getDate()
                          .toString()
                          .padStart(2, "0");
                        const formattedDate = `${year}-${month}-${day}`;
                        return <p>{formattedDate}</p>;
                      })()}
                    </TableCell>
                    <TableCell className={classes.tableCell}>
                      <Box style={{ display: "flex", alignItems: "center" }}>
                        <Image
                          width={40}
                          height={40}
                          src={job.companyLogo}
                          alt={`${job.companyName}'s Logo`}
                        />
                        <Box sx={{ marginLeft: "9px" }}>
                          <Box sx={{ fontWeight: "bold" }}>
                            {job.companyName}
                          </Box>
                          <Box>{job.companyIndustry}</Box>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell className={classes.tableCell}>
                      {job.jobType}
                    </TableCell>
                    <TableCell className={classes.tableCell}>
                      <Box sx={{ marginLeft: "40px" }}>
                        {" "}
                        {job.totalApplicants}
                      </Box>
                    </TableCell>
                    {/* <TableCell className={classes.tableCell}>
                    {job.contact.map((item, index) => (
                      <Image
                        style={{ marginLeft: "15px" }}
                        src={item}
                        alt="logo"
                        key={index}
                      />
                    ))}
                  </TableCell> */}
                    <TableCell className={classes.tableCell}>
                      <div className={classes.root}>
                        <div key={index}>
                          <FormControl variant="outlined">
                            <Select
                              id={`status-select-${index}`}
                              value={job.jobStatus}
                              onChange={(event) => handleChange(event, index)}
                            >
                              {initialStatusValues.map(
                                (option, optionIndex) => (
                                  <MenuItem key={optionIndex} value={option}>
                                    {option}
                                  </MenuItem>
                                )
                              )}
                            </Select>
                          </FormControl>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className={classes.tableCell}>
                      <Button
                        sx={{
                          backgroundColor: "green",
                          marginRight: "20px",
                        }}
                        variant="contained"
                        onClick={() => handleViewApplicantsClick(job.id)}
                      >
                        View Applicants
                      </Button>
                    </TableCell>
                    {/* <TableCell className={classes.tableCell}>
                    <IconButton
                      aria-label="vertical ellipsis menu"
                      aria-controls="menu"
                      aria-haspopup="true"
                      onClick={handleClick}
                    >
                      <MoreVertIcon />
                    </IconButton>
                    <Menu
                      id="menu"
                      anchorEl={anchorEl}
                      open={Boolean(anchorEl)}
                      onClose={handleClose}
                    >
                      <MenuItem onClick={handleClose}>Update</MenuItem>
                      <MenuItem onClick={handleClose}>Delete</MenuItem>
                    </Menu>
                  </TableCell> */}
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "end",
          marginTop: "25px",
          marginRight: "25px",
        }}
      >
        <Pagination
          // className={classes.pagination}
          count={Math.ceil(parseFloat(jobsCount) / 5)}
          page={page}
          onChange={handlePageChange}
        />
      </Box>
    </>
  );
};

export default JobsList;
