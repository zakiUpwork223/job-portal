import * as React from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function MediaCard() {
  return (
    <Card sx={{
      width: "1747px",
      height: "1050px",
      flexshrink: 0,
      borderradius: "34px",
      border: "1px solid #EFF0F6",
      background: "#FAF8F8",
      boxshadow: "0px 5px 16px 0px"
    }}>

      <Typography sx={{
        color: "#170F49",
        fontfamily: "Poppins",
        fontsize: "24px",
        fontweight: 700,
        lineheight: "35px"
      }}>Indicates required</Typography>
      <Typography sx={{
        color: "#515151",
        fontfamily: "Poppins",
        fontsize: "16px",
        fontweight: 500
      }}>Name</Typography>


      <TextField sx={{
        width: "742px",
        borderradius: "30px",
        border: "1px solid #C2C2C2",
        background: "#FFF"
      }} id="outlined-basic" placeholder="text name" />


      <Typography sx={{
        color: "#515151",
        fontfamily: "Poppins",
        fontsize: "16px",
        fontweight: 500
      }}>Organization size</Typography>


      <TextField sx={{
        width: "742px",
        borderradius: "30px",
        border: "1px solid #C2C2C2",
        background: "#FFF"
      }} id="outlined-basic" placeholder="text name" />

      <Typography sx={{
        color: "#515151",
        fontfamily: "Poppins",
        fontsize: "16px",
        fontweight: 500
      }}>Link</Typography>


      <TextField sx={{
        width: "742px",
        borderradius: "30px",
        border: "1px solid #C2C2C2",
        background: "#FFF"
      }} id="outlined-basic" placeholder="text name" />

      <Typography sx={{
        color: "#515151",
        fontfamily: "Poppins",
        fontsize: "16px",
        fontweight: 500
      }}>Organization type</Typography>


      <TextField sx={{
        width: "742px",
        borderradius: "30px",
        border: "1px solid #C2C2C2",
        background: "#FFF"
      }} id="outlined-basic" placeholder="text name" />

      <Typography sx={{
        color: "#515151",
        fontfamily: "Poppins",
        fontsize: "16px",
        fontweight: 500
      }}>Website</Typography>


      <TextField sx={{
        width: "742px",
        borderradius: "30px",
        border: "1px solid #C2C2C2",
        background: "#FFF"
      }} id="outlined-basic" placeholder="text name" />

      <Typography sx={{
        color: "#515151",
        fontfamily: "Poppins",
        fontsize: "16px",
        fontweight: 500
      }}>Organization type</Typography>


      <TextField sx={{
        width: "742px",
        borderradius: "100px",
        border: "1px solid #C2C2C2",
        background: "#FFF"
      }} id="outlined-basic" placeholder="text name" />

      <Typography sx={{
        color: "#515151",
        fontfamily: "Poppins",
        fontsize: "16px",
        fontweight: 500
      }}>Website</Typography>


      <TextField sx={{
        width: "742px",
        borderradius: "30px",
        border: "1px solid #C2C2C2",
        background: "#FFF"
      }} id="outlined-basic" placeholder="text name" />

      <Typography sx={{
        color: "#515151",
        fontfamily: "Poppins",
        fontsize: "16px",
        fontweight: 500
      }}>Industry</Typography>


      <TextField sx={{
        width: "742px",
        borderradius: "30px",
        border: "1px solid #C2C2C2",
        background: "#FFF"
      }} id="outlined-basic" placeholder="text name" />

      <Typography sx={{
        color: "#515151",
        fontfamily: "Poppins",
        fontsize: "16px",
        fontweight: 500
      }}>Tagline</Typography>


      <TextField sx={{
        width: "742px",
        borderradius: "30px",
        border: "1px solid #C2C2C2",
        background: "#FFF"
      }} id="outlined-basic" placeholder="text name" />

    </Card>
  )
}
