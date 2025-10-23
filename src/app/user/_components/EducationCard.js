import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { Box, Tooltip, Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import CustomizationDialog from "../../_components/CustomizationDialog";
import AddEducation from "../_components/AddEducation";

import { useState } from "react";
import { deleteEducation } from "../../../../lib/redux/slices/userSlice/userThunk";

const useStyles = makeStyles((theme) => ({
  horLine: {
    height: "1px",
    width: "100%",
    background: "#E7E7E7",
  },
  experCon: {
    height: " 170px",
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
    marginTop: "2%",
  },
}));

const EducationCard = ({ experienceClick, item, succeed }) => {
  const classes = useStyles();
  const dispatch = useDispatch();
  console.log("itemm", item);
  const [addEducationModal, setAddEducationModal] = useState(false);

  const handleDeleteEducation = (id) => {
    dispatch(deleteEducation(id))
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
    <div>
      <Box>
        <Box className={classes.experCon}>
          <Box
            sx={{
              display: "flex",
              gap: "17px",
              alignItems: "center",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Box
                sx={{
                  minWidth: "63px",
                  background: "red",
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
                  {item?.institute}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "13px",
                    fontWeight: "400",
                    color: "rgba(12, 12, 12, 0.70)",
                  }}
                >
                  {item?.degree}
                </Typography>
                <Box sx={{ display: "flex" }}>
                  <Typography
                    sx={{
                      fontSize: "13px",
                      fontWeight: "400",
                      color: "rgba(12, 12, 12, 0.70)",
                    }}
                  >
                  {item?.startTime?.substring(0, 10)} to{" "}
                  {item?.endTime ? item?.endTime?.substring(0, 10) : " Present"}
                  </Typography>
                </Box>
              </Box>
            </Box>
            <Box>
              <Tooltip title="Delete Educations">
                <DeleteIcon
                  sx={{ cursor: "pointer" }}
                  onClick={() => {
                    handleDeleteEducation(item.id);
                  }}
                />
              </Tooltip>
              <Tooltip title="Update Education">
                <EditIcon
                  sx={{ cursor: "pointer", ml: 1 }}
                  onClick={() => {
                    setAddEducationModal(true);
                  }}
                />
              </Tooltip>
            </Box>
          </Box>
        </Box>
      </Box>

      <CustomizationDialog
        isOpen={addEducationModal}
        title="Update Education"
        onRequestClose={() => setAddEducationModal(false)}
      >
        <AddEducation
          educationAdded={() => {
            setAddEducationModal(false);
            succeed();
          }}
          data={item}
        />
      </CustomizationDialog>
    </div>
  );
};

export default EducationCard;
