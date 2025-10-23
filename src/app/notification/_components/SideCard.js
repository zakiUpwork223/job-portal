import { Typography, Card } from '@mui/material';
import React from 'react';

function SideCard() {
  return (
    <Card sx= {{padding : 2, borderRadius : "10px"}}>
        <Typography sx = {{fontSize : "20px", fontWeight : 500}}>Manage your Notifications</Typography>
        <Typography sx = {{color : "#016B36", mt : 2, cursor: "pointer", fontWeight : 500}}>View Settings</Typography>
    </Card>
  );
}

export default SideCard;
