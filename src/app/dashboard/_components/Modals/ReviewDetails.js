"use client";
import React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import { Divider } from "@mui/material";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Avatar from "@mui/material/Avatar";
import styles from "./ReviewDetails.module.css";
import Pdf from "@/app/_assets/dashboard/svg/pdf-file.svg";
import Image from "next/image";


const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 800,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: 5,
  width: "1140px"
};



const ReviewDetails = ({ openModal, closeModal }) => {
  return (
    <div>
      <Modal
        open={openModal}
        onClose={closeModal}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}
          className={styles.modalwidth}>
          <Typography className={styles.header}
            sx={{ fontSize: "29px", fontWeight: 600 }}
          >
            Apply to TDC
            <Divider sx={{ pt: 1 }} />
          </Typography>
          <Typography className={styles.review}
            sx={{ fontSize: "24px", pt: 2, fontWeight: 600, color: "#000", }}
          >
            Review your application
          </Typography>
          <Typography className={styles.subheading} sx={{ pt: 1, fontSize: "16px", color: "#515151" }}>
            The employer will also receive a copy of your profile.
          </Typography>



          <Divider className={styles.divider} sx={{ pt: 4 }} />
          <Typography className={styles.info}
            sx={{ fontSize: "20px", fontWeight: 600, color: "#000", pt: 2 }}
          >
            Contact info
          </Typography>



          <Box sx={{ display: "flex", marginTop: "10px" }}  >
            <ListItemAvatar>
              <Avatar className={styles.avatar} sx={{ height: "61px", width: "61px" }} alt="pic" src="Ellipse_2.png" />
            </ListItemAvatar>
            <ListItemText
              primary="Paul walker"
              secondary="UI/UX Designer"
              sx={{
                '& .MuiListItemText-primary': {
                  fontSize: '16px'
                },
                '& .MuiListItemText-secondary': {
                  fontSize: '14px', pt: 1
                },
              }}
            />
          </Box>
          <Box className={styles.detail} sx={{ display: "flex", pt: 3 }}>
            <Box sx={{ color: "#515151" }}>
              <Typography sx={{ lineHeight: 2 }}>Firstname</Typography>
              <Typography sx={{ lineHeight: 2 }}>Last name</Typography>
              <Typography sx={{ lineHeight: 2 }}>Phone country code</Typography>
              <Typography sx={{ lineHeight: 2 }}>Mobile phone number</Typography>
              <Typography sx={{ lineHeight: 2 }}>Email address</Typography>
            </Box>
            <Box sx={{ pl: 5, color: "#515151" }}>
              <Typography sx={{ lineHeight: 2 }}>Paul</Typography>
              <Typography sx={{ lineHeight: 2 }}>walker</Typography>
              <Typography sx={{ lineHeight: 2 }}>Pakistan (+92)</Typography>
              <Typography sx={{ lineHeight: 2 }}>332541235</Typography>
              <Typography sx={{ lineHeight: 2 }}>paulwalker1433@gmail.com</Typography>
            </Box>
          </Box>



          <Divider sx={{ pt: 2 }} />
          <Typography className={styles.resume}
            sx={{ fontSize: "20px", fontWeight: 600, color: "#000", pt: 1 }}
          >
            Resume
          </Typography>
          <Typography className={styles.updateline} sx={{ fontSize: "16px", color: "#515151" }}>
            Be sure to include on updated resume
          </Typography>



          <Box sx={{ display: "flex" }} alignItems="flex-start" className={styles.pdf} >
            <Button>
              <Image
                src={Pdf}
                className={styles.pic}
                alt="pdf-file" />
            </Button>
            <ListItemText className={styles.primary} sx={{ pt: 2 }}
              primary="CV Graphic Designer"
              secondary={
                <React.Fragment>
                  {" Last used on 12/12/2022"}
                </React.Fragment>
              }
            />
          </Box>
          <Divider className={styles.divider1} sx={{ pt: 1 }} />
          <Typography className={styles.footer} sx={{ pt: 2, fontSize: "16px", color: "#515151" }}>
            We will automatically save your answers and resume to pre-fill future applications and improve your
            experience on TDC. You can control this in your Application Settings. Learn more</Typography>
          <Button className={styles.submit}
            sx={{
              float: "right",
              borderRadius: "4px",
              background: "#016C36",
              width: "250px",
              height: "45px",
            }}
            onClick={() => closeModal()}
          >
            <Box className={styles.buttontext} sx={{
              fontSize: "15px",
              color: "#FFFDFD",
            }}>
              submit application
            </Box>
          </Button>
        </Box>
      </Modal>
    </div >
  );
};



export default ReviewDetails;