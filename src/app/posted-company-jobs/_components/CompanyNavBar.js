"use client";
import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  TextField,
  Box,
  IconButton,
  Avatar,
  Typography,
  Divider,
  Grid,
  Tooltip,
  MenuItem,
  Menu,
  Badge,
} from "@mui/material";
import Image from "next/image";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import SearchTwoToneIcon from "@mui/icons-material/SearchTwoTone";
import InputAdornment from "@mui/material/InputAdornment";
import { useDispatch } from "react-redux";
import { usePathname, useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import {
  getMyProfile,
  getCompanies,
} from "../../../../lib/redux/slices/userSlice/userThunk";

const CompanyNavBar = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const pathname = usePathname();
  const [companies, SetCompanies] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [profileData, SetProfileData] = useState({});
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const myProfile = useSelector((state) => state.user.userProfile);
  const networkNotifications = useSelector(
    (state) => state.user.networkNotificationCount
  );
  const [messagesNotificationCount, setMessagesNotificationCount] = useState(0);


  useEffect(() => {
    if (pathname !== "/generic-search" || pathname !== "/filtered-search")
      setSearchText("");
  }, [pathname]);

 
  useEffect(() => {
    SetProfileData(myProfile);
  }, [myProfile]);

  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleHomeClick = () => {
    router.push("/company-homepage");
  };

  const handleMessagingClick = () => {
    setMessagesNotificationCount(0);
    router.push("/messages");
  };

  const handleLogout = () => {
    dispatch(logout());
    localStorage.clear();
    // router.push("/login");
    window.location.href = "/login";
  };

  const handleMenuItemClick = (route) => {
    router.push(route);
    handleMenuClose();
  };
  const handleSearchChange = (event) => {
    setSearchText(event.target.value);
  };

  const handleEnterPress = (event) => {
    if (event.key === "Enter") {
      handleSearchButtonClick();
    }
  };

  const handleSearchButtonClick = () => {
    if (searchText && searchText !== "") {
      localStorage.setItem("searchText", searchText);
      router.push(`/generic-search?searchText=${searchText}`);
    }
  };

  const companyProfiles = useSelector((state) => state.user.companyProfiles);
  let isPostedJobsPage = false;
  let isPostNewJobPage = false;
  if (pathname === "/job-post") {
    isPostNewJobPage = true;
  }
  if (pathname === "/posted-company-jobs") {
    isPostedJobsPage = true;
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await dispatch(getMyProfile());
        const fullName = response?.payload?.firstName || "";
        const middleName = response?.payload?.middleName || "";
        const lastName = response?.payload?.lastName || "";
        const profile = {
          name: `${fullName}${fullName && middleName ? " " : ""}${middleName}${(fullName || middleName) && lastName ? " " : ""
            }${lastName}`,
          avatar: response?.payload?.profile?.avatar,
          headTitle: response?.payload?.profile?.headTitle,
          phone: response?.payload?.mobilePhone,
          email: response?.payload?.email,
          workExperience: response?.payload?.profile?.work_experience,
          education: response?.payload?.profile?.education,
        };
        SetProfileData(profile);
        const companiesResponse = await dispatch(getCompanies());
        if (companiesResponse?.payload?.length > 0) {
          SetCompanies(companiesResponse?.payload);
        }
      } catch (error) { }
    };

    fetchData();
  }, [dispatch]);

  useEffect(() => {
    SetCompanies(companyProfiles);
  }, [companyProfiles]);


  const handleUserButtonClick = () => {
    router.push("/dashboard");
    setAnchorElUser(null);
  };

  const handlePostJob = () => {
    router.push("/job-post");
    setAnchorElUser(null);
  };

  const handlePostedJobs = () => {
    router.push("/posted-company-jobs");
    setAnchorElUser(null);
  };


  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };


  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);


  return (
    <AppBar
      sx={{
        background: "#016B36",
        height: "67px",
        width: "100%",
      }}
    >
      <Toolbar
        sx={{
          backgroundColor: "#016B36",
        }}
      >
        <Grid container alignItems="center">
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                textAlign: "center",
                cursor: "pointer",
              }}
            >
              <Image
                alt="logo"
                src="/logo1.png"
                width={120}
                height={53}
                onClick={handleHomeClick}
              />

              <TextField
                sx={{
                  marginTop: "5px",
                  marginLeft: "40px",
                  width: "350px",
                  backgroundColor: "#E6F3EC",
                  borderRadius: "12px",
                  height: "45px",
                  justifyContent: "center",
                  "& .MuiOutlinedInput-notchedOutline": {
                    border: "unset",
                  },
                }}
                value={searchText}
                onChange={handleSearchChange}
                placeholder="Search"
                variant="outlined"
                onKeyDown={handleEnterPress}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchTwoToneIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>
          </Grid>

          <Grid
            item
            xs={12}
            md={6}
            sx={{ display: "flex", alignItems: "center" }}
          >
            <Box
              textColor="primary"
              sx={{
                gap: 4,
                display: "flex",
                ml: 5,
              }}
            >
              {/* Home Box */}
              <Box
                onClick={handleHomeClick}
                sx={{
                  borderRadius: "10px",
                  textAlign: "center",
                  cursor: "pointer",
                  backgroundColor: "transparent",
                  transition: "background-color 0.3s",
                  "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    "& img": {
                      filter: "brightness(0) invert(1)",
                    },
                  },
                }}
              >
                <Image alt="home-icon" src="/home.png" width={25} height={25} />
                <Typography
                  label="Home"
                  sx={{
                    color: "white",
                    opacity: 1,
                    fontSize: "14px",
                    textTransform: "none",
                  }}
                >
                  Home
                </Typography>
              </Box>

              {/* Messaging Box */}
              <Box
                onClick={handleMessagingClick}
                sx={{
                  borderRadius: "10px",
                  textAlign: "center",
                  cursor: "pointer",
                  backgroundColor: "transparent",
                  transition: "background-color 0.3s",
                  "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    "& img": {
                      filter: "brightness(0) invert(1)",
                    },
                  },
                }}
              >
                <Badge
                  color="secondary"
                  badgeContent={messagesNotificationCount}
                >
                  <Image
                    alt="message-icon"
                    src="/message.png"
                    width={25}
                    height={25}
                  />
                </Badge>
                <Typography
                  sx={{
                    color: "white",
                    opacity: 1,
                    fontSize: "14px",
                    textTransform: "none",
                    mt: "5px"
                  }}
                >
                  Messaging
                </Typography>
              </Box>
            </Box>

              <Divider
                orientation="vertical"
                sx={{
                  height: 50,
                  mx: 1,
                  backgroundColor: "white",
                  marginLeft: "20px",
                }}
              />
              <Box
                sx={{
                  flexGrow: 0,
                  position: "relative",
                  justifyContent: "flex-end",
                }}
              >
                <IconButton>
                  <Avatar alt="Paul Walker" src={companies[0]?.logo} />
                  <Box sx={{ display: "flex" }}>
                    <Typography
                      sx={{
                        fontSize: "14.5px",
                        color: "#1976D2",
                        marginLeft: "5px",
                        color: "#FFFFFF"
                      }}
                    >
                      {companies[0]?.name}
                    </Typography>
                    <KeyboardArrowDownIcon sx={{ color: "#FFFFFF" }}
                      onClick={handleOpenUserMenu}
                    />
                  </Box>
                </IconButton>

                <Menu
                  sx={{ mt: "45px" }}
                  id="menu-appbar"
                  anchorEl={anchorElUser}
                  anchorOrigin={{
                    vertical: "top",
                    horizontal: "right",
                  }}
                  keepMounted
                  transformOrigin={{
                    vertical: "top",
                    horizontal: "right",
                  }}
                  open={Boolean(anchorElUser)}
                  onClose={handleCloseUserMenu}
                >
                  {!isPostNewJobPage && (
                    <MenuItem onClick={handlePostJob}>Post A New Job</MenuItem>
                  )}
                  {!isPostedJobsPage && (
                    <MenuItem onClick={handlePostedJobs}>Posted Jobs</MenuItem>
                  )}
                  <MenuItem onClick={handleUserButtonClick}>
                    {profileData.name}
                  </MenuItem>
                  <MenuItem onClick={handleLogout}>Logout</MenuItem>
                </Menu>
              </Box>
          </Grid>
        </Grid>
      </Toolbar>
    </AppBar>
  );
};

export default CompanyNavBar;
