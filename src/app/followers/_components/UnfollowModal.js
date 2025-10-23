import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import CloseIcon from "@mui/icons-material/Close";
import { Divider } from "@mui/material";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: "10px",
};

export default function UnfollowModal() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <div>
      <Button
        onClick={handleOpen}
        sx={{
          color: "#016C36",
          backgroundColor: "#FFFFFF",
          width: "134px",
          border: "1px solid #016C36",
          borderRadius: "12px",
          fontSize: "13px",
          mt: 3,
          textTransform: "none",
          "&:first-letter": {
            textTransform: "uppercase",
          },
        }}
      >
        Following
      </Button>
      <Modal open={open} onClose={handleClose}>
        <Box sx={style}>
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Box>
              <Typography sx={{ fontSize: "16px", fontWeight: 600, mb: 3 }}>
                Unfollow
              </Typography>
            </Box>
            <Box sx={{ cursor: "pointer" }}>
              <CloseIcon onClick={handleClose} sx={{ color: "#016C36" }} />
            </Box>
          </Box>
          <Divider />
          <Typography sx={{ mt: 4, mb: 4, fontWeight: 500 }}>
            You are about to unfollow Jitu Chauhan
          </Typography>
          <Divider />
          <Box sx={{ display: "flex", gap: 2, float: "right", mt: 5 }}>
            <Box>
              <Button
                onClick={handleClose}
                sx={{
                  width: "100px",
                  height: "40px",
                  backgroundColor: "#white",
                  color: "#016C36",
                  border: "1px solid #016C36",
                  borderRadius: "12px",
                  textTransform: "none",
                  "&:first-letter": {
                    textTransform: "uppercase",
                  },
                }}
              >
                Cancel
              </Button>
            </Box>
            <Box>
              <Button
                sx={{
                  width: "100px",
                  height: "40px",
                  backgroundColor: "#016C36",
                  color: "#FFFDFD",
                  borderRadius: "12px",
                  textTransform: "none",
                  "&:first-letter": {
                    textTransform: "uppercase",
                  },
                  "&:hover": {
                    backgroundColor: "#016C36",
                  },
                }}
              >
                Unfollow
              </Button>
            </Box>
          </Box>
        </Box>
      </Modal>
    </div>
  );
}
