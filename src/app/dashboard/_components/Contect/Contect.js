import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';

const ConnectUsers = () => {
  return (
    <Card
      sx={{
        width: "100%", // Use percentage for width to make it responsive
        borderRadius: "13px", // Adjust the border-radius
      }}
    >
      <Box sx={{ m: 2, fontSize: "16.76px", fontWeight: "600", fontFamily: "Poppins" }}>
        people
      </Box>
      <List sx={{ width: '100%', bgcolor: 'background.paper' }}>
        <ListItem alignItems="flex-start">
          <ListItemAvatar>
            <Avatar alt="Elp-1.png" src="Elp-1.png" />
          </ListItemAvatar>
          <ListItemText
            primary="Jitu Chauhan"
            secondary={
              <React.Fragment>
                <Box container sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography
                    sx={{
                      display: 'inline'

                    }}
                    component="span"
                    variant="body2"
                    color="text.primary"
                  >
                    View Jitu Chauhan’s profile
                    <Typography>2nd degree connection</Typography>
                    <Typography>HR || Technical Recruiter || Employer Branding || Hiring Tech Talent</Typography>
                    <Typography>Ahmedabad, India</Typography>
                  </Typography>
                  <Box sx={{ pt: 3 }}>
                    <Button variant="outlined" color="success">
                      Connect
                    </Button>
                  </Box>
                </Box>

                <Box container sx={{ display: "flex", justifyContent: "space-between" }}></Box>
              </React.Fragment>
            }
          />
        </ListItem>
        <ListItem alignItems="flex-start">
          <ListItemAvatar>
            <Avatar alt="Elp-2.png" src="Elp-2.png" />
          </ListItemAvatar>
          <ListItemText
            primary="Haseeb Khawaja"
            secondary={
              <React.Fragment>
                <Box container sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography
                    sx={{
                      display: 'inline',
                    }}
                    component="span"
                    variant="body2"
                    color="text.primary"
                  >
                    View Haseeb Khawaja’s profile
                    <Typography>Solving Real World Problems | Entrepreneur | Growth Specialist | Customer success specialist</Typography>
                    <Typography>Lahore District</Typography>
                  </Typography>
                  <Box sx={{ pt: 2, marginLeft: "10px" }}>
                    <Button variant="outlined" color="success">
                      Connect
                    </Button>
                  </Box>
                </Box>

                <Box container sx={{ display: "flex", justifyContent: "space-between" }}></Box>
              </React.Fragment>
            }
          />
        </ListItem>
        <ListItem alignItems="flex-start">
          <ListItemAvatar>
            <Avatar alt="Elp-3.png" src="Elp-3.png" />
          </ListItemAvatar>
          <ListItemText
            primary="Haseeb Sohail"
            secondary={
              <React.Fragment>
                <Box container sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography
                    sx={{
                      display: 'inline',
                    }}
                    component="span"
                    variant="body2"
                    color="text.primary"
                  >
                    <Typography>HR || Technical Recruiter || Employer Branding || Hiring Tech Talent</Typography>
                    Lahore
                  </Typography>
                  <Box>
                    <Button variant="outlined" color="success">
                      Connect
                    </Button>
                  </Box>
                </Box>

                <Box container sx={{ display: "flex", justifyContent: "space-between" }}></Box>
              </React.Fragment>
            }
          />
        </ListItem>
        <Box sx={{ display: 'flex', justifyContent: "center", color: "#000000", fontWeight: "600", fontFamily: "Poppins" }}>
          <Button sx={{ color: "#000000", fontWeight: "600", fontFamily: "Poppins" }}>See all people result</Button>
        </Box>
      </List>
    </Card>
  );
}


export default ConnectUsers;