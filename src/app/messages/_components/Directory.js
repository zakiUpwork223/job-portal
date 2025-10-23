import React from 'react';
import Divider from "@mui/material/Divider";
import {
  Box,
  Card,
  Typography,
  TextField,
  ListItem,
  List,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Paper,
  Button
} from "@mui/material";
import MoreVertIcon from '@mui/icons-material/MoreVert';

const data = [
  { id: 1, name: 'Florencio Dorrance', role: 'Market Development Manager', avatarSrc: 'Frame 11.png' },
  { id: 2, name: 'Benny Spanbauer', role: 'Area Sales Manager', avatarSrc: 'Frame 12.png' },
  { id: 3, name: 'Jamel Eusebio', role: 'Administrator', avatarSrc: 'Frame 13.png' },
  { id: 4, name: 'Lavern Laboy', role: 'Account Executive', avatarSrc: 'Frame 14.png' },
  { id: 5, name: 'Alfonzo Schuessler', role: 'Proposal Writer', avatarSrc: 'Frame 15.png' },
  { id: 6, name: 'Florencio Dorrance', role: 'Market Development Manager', avatarSrc: 'Frame 16.png' },

];


function Directory() {
  return (
    <Card sx = {{padding : 2}}>
      <Box sx = {{display : "flex",justifyContent : "space-between", mb : 2, mt : 1}}> 
        <Box><Typography sx = {{fontSize : "23px", fontWeight : 600}}>Directory</Typography></Box>
        <Box><MoreVertIcon sx = {{color : "#016C36", borderRadius : "50%", backgroundColor : "#8ED3B13D", padding : "5px", fontSize : "32px", cursor : "pointer"}}/></Box>
      </Box>
      <Divider />
    <Box sx = {{display : "flex", gap : 1, mt : 2, mb : 2}}>
      <Typography sx={{ color: "#202020", fontSize: "16px", fontWeight: 600 }}>Team Members</Typography>
      <Box sx = {{fontSize: "16px", fontWeight: 600, mt : "2px"}}>({data.length})</Box>
      </Box>
      <List sx = {{mb : 2}}>
        {data.map(item => (
          <ListItem key={item.id}>
            <ListItemAvatar>
              <Avatar alt={item.name} src={item.avatarSrc} />
            </ListItemAvatar>
            <ListItemText
              primary={
                <Typography variant="body2" color="text.primary" sx={{ fontSize: "16px", fontWeight: "700" }}>
                  {item.name}
                </Typography>
              }
              secondary={
                <Typography component="span" variant="body2" color="text.primary" sx={{ fontSize: "13px", color : "#00000066"}}>
                  {item.role}
                </Typography>
              }
            />
          </ListItem>
        ))}
      </List>
    </Card>
  );
}

export default Directory;
