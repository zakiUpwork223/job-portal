import CustomizationDialog from "@/app/_components/CustomizationDialog";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { Box, Tooltip, Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { deleteExperience } from "../../../../lib/redux/slices/userSlice/userThunk";
import AddWork from "./AddWork";

const useStyles = makeStyles((theme) => ({
  horLine: {
    height: "1px",
    width: "100%",
    background: "#E7E7E7",
  },
  experCon: {
    height: " 170px",
    marginTop: "2%",
    width: "100%",
    border: "1px solid #C2C2C2",
    resize: "none",
    borderRadius: "20px",
    fontSize: "16px",
    color: "rgba(12, 12, 12, 0.70)",
    padding: "26px",
    background: "#FBFBFB",
    fontWeight: "400",
    position: "relative",
  },
}));

const ExperienceCard = ({ experienceClick, item, succeed }) => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const [addWorkModal, setAddWorkModal] = useState(false);

  const handleDeleteExperience = (id) => {
    console.log("hiii", id);
    dispatch(deleteExperience(id))
      .unwrap()
      .then(() => {
        toast.success("Experience deleted successfully");
        succeed();
      })
      .catch(() => {
        toast.error("Failed to delete Experience");
      });
  };

  return (
    <>
      <Box>
        <Box className={classes.experCon}>
          <Box
            sx={{
              display: "flex",
              gap: "17px",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Box
                sx={{
                  minWidth: "63px",
                  width: "63px",
                  minHeight: "63px",
                  height: "63px",
                  background: "lightgray",
                }}
              >
                {/* <Image src={} alt=''/> */}
              </Box>
              <Box sx={{ ml: 2 }}>
                <Typography
                  sx={{
                    fontSize: "16px",
                    fontWeight: "600",
                    color: "rgba(12, 12, 12, 0.70)",
                  }}
                >
                  {item?.jobTitle}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "13px",
                    fontWeight: "400",
                    color: "rgba(12, 12, 12, 0.70)",
                  }}
                >
                  {item?.companyName} · {item?.jobType}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "13px",
                    fontWeight: "400",
                    color: "rgba(12, 12, 12, 0.70)",
                  }}
                >
                  {item?.startTime?.substring(0, 10)} to{" "}
                  {item?.endTime ? item?.endTime?.substring(0, 10) : "Present"}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "13px",
                    fontWeight: "400",
                    color: "rgba(12, 12, 12, 0.70)",
                  }}
                >
                  {item?.workPlace_Type}
                </Typography>
                {item?.description && (
                  <Box display={"flex"} gap={"10px"}>
                    <Typography
                      sx={{
                        fontSize: "13px",
                        fontWeight: "500",
                        color: "rgba(12, 12, 12, 0.70)",
                      }}
                    >
                      Description
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "11px",
                        fontWeight: "400",
                        color: "rgba(12, 12, 12, 0.70)",
                        width: "80%",
                      }}
                    >
                      {item?.description}
                    </Typography>
                  </Box>
                )}
              </Box>
            </Box>
            <Box>
              <Tooltip title="Delete Experience">
                <DeleteIcon
                  sx={{ cursor: "pointer" }}
                  onClick={() => {
                    handleDeleteExperience(item.id);
                  }}
                />
              </Tooltip>

              <Tooltip title="Update Experience">
                <EditIcon
                  sx={{ cursor: "pointer", ml: 1 }}
                  onClick={() => {
                    setAddWorkModal(true);
                  }}
                />
              </Tooltip>
            </Box>
          </Box>
        </Box>
      </Box>
      <CustomizationDialog
        isOpen={addWorkModal}
        title="Update Work"
        onRequestClose={() => setAddWorkModal(false)}
      >
        <AddWork
          workAdded={() => {
            setAddWorkModal(false);
            succeed();
          }}
          data={item}
        />
      </CustomizationDialog>
    </>
  );
};

export default ExperienceCard;
