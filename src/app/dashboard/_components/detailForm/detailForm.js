import * as React from 'react';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Checkbox from '@mui/material/Checkbox';
import Divider from '@mui/material/Divider';
import FileUploadOutlinedIcon from '@mui/icons-material/FileUploadOutlined';
import styles from "./detailForm.module.css";


const label = { inputProps: { 'aria-label': 'Checkbox demo' } };

const DetailForm = () => {
  return (
    <Card>

      <Card sx={{
        display: "flex",
        width: "1920px",
        height: "100%",
        background: "#FFF"
      }}>
        {/* eslint-disable-next-line @next/next/no-img-element  */}
        <img sx={{ width: "10px", height: "10px" }} alt="arrow" src="ep.png"></img>
        <Typography className={styles.topic} sx={{
          display: "flex", alignItems: "center", color: "#000",
          fontfamily: "Poppins",
          fontSize: "26.33px",
          fontWeight: 400,
        }}>Let’s get started with a few details about your company.</Typography>
      </Card>

      <Box className={styles.color} sx={{
        background: "#FAF8F8",
        width: "1920px",
        p: 10
      }}>
        <Card className={styles.background} sx={{
          width: "1747px",
          height: "1000px",
          flexshrink: 0,
          borderRadius: "34px",
          border: "1px solid #EFF0F6",
          boxshadow: "0px 5px 16px 0px",
          background: "#FAF8F8",
        }}>

          <Box className={styles.maincard} sx={{ display: "flex", justifyContent: "space-around" }}>
            <Box className={styles.card1}>
              <Typography className={styles.head} sx={{
                color: "#170F49",
                fontfamily: "Poppins",
                fontSize: "24px",
                fontWeight: 800,
                lineheight: 3
              }}>Indicates required</Typography>
              <Divider />
              <Typography sx={{
                pt: 7,
                color: "#515151",
                fontfamily: "Poppins",
                fontSize: "16px",
                fontWeight: 700
              }}>Name</Typography>

              {/* <TextField
                className="inputRounded"
                placeholder="Search"
                variant="outlined"
              />
               */}
              {<TextField className={styles.name} sx={{
                width: "742px",
                borderRadius: "30px",
                // border: "1px solid #C2C2C2",
                background: "#FFF"
              }} id="outlined-basic" placeholder="Add your organization name" />}

              <Typography sx={{
                pt: 7,
                color: "#515151",
                fontfamily: "Poppins",
                fontSize: "16px",
                fontWeight: 700
              }}>Link</Typography>


              <TextField className={styles.link} sx={{
                width: "742px",
                borderRadius: "30px",
                // border: "1px solid #C2C2C2",
                background: "#FFF"
              }} id="outlined-basic" placeholder="add your unique address" />

              <Typography className={styles.more} sx={{
                pt: 3,
                color: "#016C36",
                fontfamily: "Poppins",
                fontSize: "16px",
                fontWeight: 800
              }}>Learn more about the Page Public URL</Typography>

              <Typography sx={{
                pt: 5,
                color: "#515151",
                fontfamily: "Poppins",
                fontSize: "16px",
                fontWeight: 700
              }}>Website</Typography>


              <TextField className={styles.website} sx={{
                width: "742px",
                borderRadius: "30px",
                // border: "1px solid #C2C2C2",
                background: "#FFF"
              }} id="outlined-basic" placeholder="www." />

              <Typography sx={{
                pt: 7,
                color: "#515151",
                fontfamily: "Poppins",
                fontSize: "16px",
                fontWeight: 700
              }}>Website</Typography>


              <TextField className={styles.website1} sx={{
                width: "742px",
                borderRadius: "30px",
                // border: "1px solid #C2C2C2",
                background: "#FFF"
              }} variant="outlined" placeholder="www." />

              <Typography sx={{
                pt: 7,
                color: "#515151",
                fontfamily: "Poppins",
                fontSize: "16px",
                fontWeight: 700
              }}>Industry</Typography>


              <TextField className={styles.industry} sx={{
                width: "742px",
                borderRadius: "30px",
                // border: "1px solid #C2C2C2",
                background: "#FFF"
              }} id="outlined-basic" placeholder="services" />

              <Box
                sx={{
                  width: "706px",
                  color: "#515151",
                  fontfamily: "Poppins",
                  fontSize: "17px",
                  fontWeight: 500,
                  display: "flex",
                }}>
                <Checkbox classsName={styles.checkboxes} {...label} defaultChecked />
                <Typography className={styles.verify} sx={{ pt: 3 }}>I verify that I am an authorized representative of this organization and have the right to
                  act on its behalf in the creation and management of this page. The organization and I agree to the additional terms for Pages.</Typography>
              </Box>

            </Box>

            <Box className={styles.card2}>
              <Typography sx={{
                pt: 11,
                color: "#515151",
                fontfamily: "Poppins",
                fontSize: "16px",
                fontWeight: 700
              }}>Organization size</Typography>


              <TextField className={styles.organizationsize} sx={{
                width: "742px",
                borderRadius: "100px",
                // border: "1px solid #C2C2C2",
                background: "#FFF"
              }} id="outlined-basic" placeholder="Select size" />

              <Typography sx={{
                pt: 7,
                color: "#515151",
                fontfamily: "Poppins",
                fontSize: "16px",
                fontWeight: 700
              }}>Organization type</Typography>


              <TextField className={styles.organizationtype} sx={{
                width: "742px",
                borderRadius: "30px",
                // border: "1px solid #C2C2C2",
                background: "#FFF"
              }} id="outlined-basic" placeholder="Select size" />

              <Typography sx={{
                pt: 9,
                color: "#515151",
                fontfamily: "Poppins",
                fontSize: "16px",
                fontWeight: 700
              }}>Organization type</Typography>

              <Box className={styles.upload}
                sx={{
                  width: "742px",
                  height: "212px",
                  // borderRadius: "30px",
                  border: "1px solid #C2C2C2",
                  background: "#FFF",
                  display: "flex", alignItems: "center", justifyContent: "center"
                }}>
                <Box>
                  <Box sx={{
                    display: 'flex',
                    alignItems: 'center',
                    color: "rgba(0, 0, 0, 0.21)", fontSize: "18px",
                    fontweight: 500,
                  }}><FileUploadOutlinedIcon sx={{ fontSize: 38, pr: 1 }} /> Choose file
                  </Box>
                  <Typography sx={{
                    color: "rgba(0, 0, 0, 0.21)",
                    fontSize: "10.925px",
                    fontweight: 500,
                    pl: 4
                  }}>Upload to see preview</Typography>
                </Box>
              </Box>


              <Typography sx={{
                pt: 7,
                color: "#515151",
                fontfamily: "Poppins",
                fontSize: "16px",
                fontWeight: 700
              }}>Tagline</Typography>


              <TextField className={styles.tagline} sx={{
                width: "742px",
                borderRadius: "30px",
                // border: "1px solid #C2C2C2",
                background: "#FFF"
              }} id="outlined-basic" placeholder="Select size" />

              <Box sx={{
                color: "#515151",
                fontfamily: "Poppins",
                pt: 2
              }}>
                < Typography className={styles.end} sx={{ fontSize: "16px" }} > Use your tagline to briefly describe what your organization does.This can be changed later.</Typography>
                <Typography className={styles.end1} sx={{ fontSize: "16px" }}>0/120120 maximum characters allowed.</Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "flex-end", pt: 3 }}>
                <Box className={styles.button} sx={{
                  display: "flex", width: "192px",
                  height: "57px",
                  borderRadius: "8px",
                  background: "#016C36",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  color: "#FFFDFD",
                  fontfamily: "Poppins",
                  fontsize: "18px"
                }}>Create Page</Box>
              </Box>
            </Box>
          </Box>
        </Card >
      </Box >
    </Card >
  )
};

export default DetailForm;
