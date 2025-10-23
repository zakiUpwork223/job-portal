import React, { useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  ListItem,
  List,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Paper,
  Divider,
  Card,
  Popper,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import InputAdornment from '@mui/material/InputAdornment';
import CloseIcon from '@mui/icons-material/Close';
import OpenInFullIcon from '@mui/icons-material/OpenInFull';
import CloseFullscreenIcon from '@mui/icons-material/CloseFullscreen';


// const data = [
//   { id: 1, name: "Ammara Kaleem", avatarSrc: "Ellipse 3.png" },
//   { id: 2, name: "Ansha Ateeq", avatarSrc: "Ellipse 4.png" },
//   { id: 3, name: "Rafay Waqar", avatarSrc: "Ellipse 5.png" },
//   // { id: 4, name: "Rafay Waqar", avatarSrc: "Ellipse 5 (1).png" },
//   // { id: 5, name: "Mehwish Osmani", avatarSrc: "Frame 11.png" },
// ];



function Chat({ onClick }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [closeCard, setCloseCard] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const handleToggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const handleOpen = () => {
    setCloseCard(false);
  };

 const handleClose = () => {
  setCloseCard(true);
  setIsExpanded(false); 
};

  const handleClick = (event) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
    handleOpen();
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popper' : undefined;

  return (
    <>
      <div>      
         <Box
         onClick = {handleClick}
         >
         Chat
         </Box>
        <Popper id={id} open={open} anchorEl={anchorEl}  sx={{ position: 'relative', bottom: 0 }} >
          {!closeCard && (
            <Card  sx={{
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              width: isExpanded ? '140%' : '120%',
              height: isExpanded ? '60vh' : '50vh',
              right: isExpanded ?  320 : 260,
              bottom : 0,
              top : 100
            }}
            
            >

              <Box>
                <List>
                  <ListItem sx={{ display: 'flex' }}>
                    <ListItemAvatar>
                      <Avatar
                        src="/pic1.png"
                        alt="Aavtar_img"
                        sx={{ width: '45px', height: '45px' }}
                      />
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Typography
                          color="text.primary"
                          sx={{
                            fontSize: '20px',
                            fontWeight: '700',
                          }}
                        >
                          Emery Ambrose
                        </Typography>
                      }
                      secondary={
                        <Typography variant="body2" color="text.secondary">
                          Active Now
                        </Typography>
                      }
                    />
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Box
                        onClick={handleToggleExpand}
                        sx={{ color: '#016B36', cursor: 'pointer' }}
                        aria-label="expand"
                      >
                        {isExpanded ? <CloseFullscreenIcon /> : <OpenInFullIcon />}
                      </Box>
                      <Box
                        onClick={handleClose}
                        sx={{ color: '#016B36', cursor: 'pointer' }}
                        aria-label="close"
                      >
                        <CloseIcon />
                      </Box>
                    </Box>
                  </ListItem>
                </List>
                <Divider />
              </Box>

              <List sx={{ padding: 2 }}>
                {/* Received Message */}
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'flex-start',
                    marginBottom: '10px',
                    gap: 1,
                  }}
                >
                  <Box>
                    <Avatar src="/pic2.png" alt=" " />
                  </Box>
                  <Box>
                    <Paper
                      sx={{
                        p: '10px',
                        borderRadius: '10px',
                        maxWidth: '300px',
                        wordWrap: 'break-word',
                      }}
                    >
                      <Typography>Received Message</Typography>
                    </Paper>
                  </Box>
                </Box>

                {/* Sent Message */}
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'row-reverse',
                    alignItems: 'flex-start',
                    marginBottom: '10px',
                    mt: 4,
                    gap: 1,
                  }}
                >
                  <Box>
                    <Avatar src="/pic1.png" alt="Avatar_Img" />
                  </Box>
                  <Box>
                    <Paper
                      sx={{
                        p: '10px',
                        borderRadius: '10px',
                        maxWidth: '300px',
                        wordWrap: 'break-word',
                        backgroundColor: '#016C36',
                        color: '#FFFFFF',
                      }}
                    >
                      <Typography>Sent Message</Typography>
                    </Paper>
                  </Box>
                </Box>
              </List>

              <Box
                sx={{
                  display: 'flex',
                  gap: 2,
                  paddingLeft: 2,
                  paddingRight: 2,
                  justifyContent: 'space-between',
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: '100%',
                  paddingBottom: 2,
                }}
              >
                <TextField
                  placeholder="Type a message"
                  variant="outlined"
                  fullWidth
                  sx={{
                    border: '3px solid #016B36',
                    backgroundColor: 'white',
                    borderRadius: '14px',
                    '& .MuiOutlinedInput-notchedOutline': {
                      border: 'unset',
                    },
                  }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <SendIcon sx={{ cursor: 'pointer', color: '#016B36' }} />
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>
            </Card>
          )}
        </Popper>
      </div>
    </>
  );
}

export default Chat;
