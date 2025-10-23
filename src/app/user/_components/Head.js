"use client";
import ListItem from "@mui/material/ListItem";
import { useEffect, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import styles from "../User.module.css";


const Head = ({ onSave, toggle, availabilityValue }) => {
  const [open, setOpen] = useState(false);
  const handleModalOpen = () => setOpen(true);
  const [saveButton, setSaveButton] = useState(false);
  const [checked, setChecked] = useState(availabilityValue);
  const loadingStatus = useSelector((state) => state.user.loading);

  const handleChange = () => {
    toggle(!checked);
    setChecked(!checked);
  };

  useEffect(() => {
    setChecked(availabilityValue);
  }, [availabilityValue]);

  return (
    <div>
      <Box
        sx={{
          height: "auto",
          width: "100%",
          maxWidth: "100%",
          borderRadius: "21px",
          paddingY: "25px",
          paddingX: "10px",
        }}
        onClick={handleModalOpen}
      >
        <ListItem
          alignItems="flex-start"
          sx={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              display: "flex",
              width: "100%",
              justifyContent: "space-between",
            }}
          >
            <Typography
              variant="h6"
              component="h2"
              sx={{ width: "141px", fontSize: "24px", fontWeight: "600", mt: 1 }}
              className={styles.headTitle}
            >
              Edit Profile
            </Typography>

            {/* <div style={{ marginLeft: "auto" }}>
              {" "}
              <Typography variant="h6" className={styles.headH6}>
                Available for hire?
              </Typography>{" "}
            </div>

            <div style={{ marginLeft: "10px" }}>
              {" "}
              <Switch
                onChange={handleChange}
                checked={checked}
                offColor="#d1d5db"
                onColor="#7fb89b"
                uncheckedIcon={false}
                checkedIcon={false}
                height={20}
                width={50}
                onHandleColor="#016c36"
                offHandleColor="#adb2ba"
              />
            </div> */}
            <Button
              variant="contained"
              onClick={() => {
                setSaveButton(true);
                onSave();
              }}
              disabled={loadingStatus}
              sx={{
                width: "195px",
                height: "57px",
                backgroundColor: "#016C36",
                color: "var(--text-primary-1)",
                fontWeight: "500",
                fontSize: "18px",
                fontWeight: "600",
                borderRadius: "24px",
                textTransform: 'none',
                '&:first-letter': {
                  textTransform: 'uppercase'
                }
              }}
            >
              {loadingStatus ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </ListItem>
      </Box>
    </div>
  );
};

export default Head;
