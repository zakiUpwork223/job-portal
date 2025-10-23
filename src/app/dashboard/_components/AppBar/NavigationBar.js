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
import WorkIcon from "@mui/icons-material/Work";
import SearchTwoToneIcon from "@mui/icons-material/SearchTwoTone";
import InputAdornment from "@mui/material/InputAdornment";
import {
  getMyProfile,
  getCompanies,
  getConnectionRequests,
  getApprovedConnections,
  getEventNotifications,
} from "../../../../../lib/redux/slices/userSlice/userThunk";
import { updateProfileData } from "../../../../../lib/redux/slices/userSlice/userSlice";
import { useDispatch } from "react-redux";
import { logout } from "../../../../../lib/redux/slices/authSlice/authSlice";
import { updateNetworkNotificationCount } from "../../../../../lib/redux/slices/userSlice/userSlice";
import { usePathname, useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { withAuth } from "../../../../../lib/redux/withAuth";
import socket, {
  setupEventNotificationListener,
  setupNetworkNotificationListener,
  setupMessagesNotificationListener,
} from "../../../../../lib/services/socket";

const NavigationBar = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const pathname = usePathname();
  const [companies, SetCompanies] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [profileData, SetProfileData] = useState({});
  const [anchorEl, setAnchorEl] = useState(null);
  const myProfile = useSelector((state) => state.user.userProfile);
  const networkNotifications = useSelector(
    (state) => state.user.networkNotificationCount
  );
  const [evetnsNotificationCount, setEventsNotificationCount] = useState(0);
  const [networkNotificationCount, setNetworkNotificationCount] = useState(0);
  const [messagesNotificationCount, setMessagesNotificationCount] = useState(0);
  const [connectionRequests, setConnectionRequests] = useState([]);
  const [approvedConnections, setApprovedConnections] = useState([]);

  useEffect(() => {
    const fetchRequests = async () => {
      const response = await dispatch(getConnectionRequests());
      setConnectionRequests(response?.payload);
      dispatch(
        updateNetworkNotificationCount(
          networkNotificationCount + response?.payload?.length
        )
      );
      setNetworkNotificationCount(
        networkNotificationCount + response?.payload?.length
      );
    };
    const fetchApproved = async () => {
      const response = await dispatch(getApprovedConnections());
      setApprovedConnections(response?.payload);
    };

    fetchRequests();
    fetchApproved();
  }, []);

  const incrementNetworkNotificationCount = () => {
    dispatch(updateNetworkNotificationCount(networkNotificationCount + 1));
    setNetworkNotificationCount((prevCount) => prevCount + 1);
  };

  const incrementMessagesNotificationCount = () => {
    setMessagesNotificationCount((prevCount) => prevCount + 1);
  };

  const incrementEventsNotificationCount = () => {
    setEventsNotificationCount((prevCount) => prevCount + 1);
  };

  useEffect(() => {
    if (pathname !== "/generic-search" || pathname !== "/filtered-search")
      setSearchText("");
  }, [pathname]);

  useEffect(() => {
    // joinNotificationRoom(myProfile?.id);
    setupNetworkNotificationListener((data) => {
      incrementNetworkNotificationCount();
    });
    setupEventNotificationListener((data) => {
      incrementEventsNotificationCount();
    });
    setupMessagesNotificationListener((data) => {
      incrementMessagesNotificationCount();
    });
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await dispatch(getMyProfile());
        const fullName = response?.payload?.firstName || "";
        const middleName = response?.payload?.middleName || "";
        const lastName = response?.payload?.lastName || "";
        const profile = {
          id: response?.payload?.id,
          name: `${fullName}${fullName && middleName ? " " : ""}${middleName}${
            (fullName || middleName) && lastName ? " " : ""
          }${lastName}`,
          avatar: response?.payload?.profile?.avatar,
          headTitle: response?.payload?.profile?.headTitle,
          phone: response?.payload?.mobilePhone,
          email: response?.payload?.email,
          workExperience: response?.payload?.profile?.work_experience,
          education: response?.payload?.profile?.education,
        };
        SetProfileData(profile);
        dispatch(updateProfileData(profile));
        const companiesResponse = await dispatch(getCompanies());
        if (companiesResponse?.payload?.length > 0) {
          SetCompanies(companiesResponse?.payload);
        }
      } catch (error) {}
    };

    const fetchNotifications = async () => {
      await dispatch(getEventNotifications(myProfile?.id));
    };

    fetchData();
    fetchNotifications();
  }, [dispatch, myProfile?.id]);

  useEffect(() => {
    SetProfileData(myProfile);
  }, [myProfile]);

  useEffect(() => {
    console.log("networkNotificationCount in navbar", networkNotifications);
    setNetworkNotificationCount(networkNotifications);
  }, [networkNotifications]);


  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleHomeClick = () => {
    router.push("/dashboard");
  };
  const handleMyNetworkClick = () => {
    router.push("/network");
  };
  const handleJobsClick = () => {
    router.push("/jobs");
  };
  const handleEventsClick = () => {
    router.push("/events");
  };
  const handleMessagingClick = () => {
    setMessagesNotificationCount(0);
    router.push("/messages");
  };
  const handleNotificationClick = () => {
    setEventsNotificationCount(0);
    router.push("/notification");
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
                gap: 3,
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

              {/* MyNetwork Box */}
              <Box
                onClick={handleMyNetworkClick}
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
                  badgeContent={networkNotificationCount}
                >
                  <Image
                    alt="network-icon"
                    src="/network.png"
                    width={35}
                    height={25}
                  />
                </Badge>
                <Typography
                  sx={{
                    color: "white",
                    opacity: 1,
                    fontSize: "14px",
                    textTransform: "none",
                  }}
                >
                  MyNetwork
                </Typography>
              </Box>

              {/* Jobs Box */}
              <Box
                onClick={handleJobsClick}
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
                <Image alt="jobs-icon" src="/jobs.png" width={25} height={25} />
                <Typography
                  sx={{
                    color: "white",
                    opacity: 1,
                    fontSize: "14px",
                    textTransform: "none",
                  }}
                >
                  Jobs
                </Typography>
              </Box>

              {/* Events Box */}
              <Box
                onClick={handleEventsClick}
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
                <Image
                  alt="events-icon"
                  src="/events.png"
                  width={25}
                  height={25}
                />
                <Typography
                  sx={{
                    color: "white",
                    opacity: 1,
                    fontSize: "14px",
                    textTransform: "none",
                  }}
                >
                  Events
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
                  }}
                >
                  Messaging
                </Typography>
              </Box>

              {/* Notification Box */}
              <Box
                onClick={handleNotificationClick}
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
                <Badge color="secondary" badgeContent={evetnsNotificationCount}>
                  <Image
                    alt="notification-icon"
                    src="/notif.png"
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
                  }}
                >
                  Notification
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

            <Box>
              <Tooltip title="Open settings">
                <IconButton onClick={handleMenuClick}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <Avatar
                      alt="Remy Sharp"
                      src={profileData?.avatar}
                      sx={{ width: 40, height: 40 }}
                    />
                    <Box sx={{ display: "flex" }}>
                      <Typography sx={{ cursor: "pointer", color: "white" }}>
                        {profileData?.name}
                      </Typography>
                      <KeyboardArrowDownIcon sx={{ color: "white" }} />
                    </Box>
                  </Box>
                </IconButton>
              </Tooltip>
              <Menu
                sx={{ mt: "50px" }}
                id="menu-appbar"
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                anchorOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                transformOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
              >
                <MenuItem onClick={() => handleMenuItemClick("/view-profile")}>
                  <Typography variant="body2" textAlign="center">
                    View Profile
                  </Typography>
                </MenuItem>

                <MenuItem onClick={() => handleMenuItemClick("/user")}>
                  <Typography variant="body2" textAlign="center">
                    Edit Profile
                  </Typography>
                </MenuItem>

                {companies.length === 0 && (
                  <MenuItem onClick={() => handleMenuItemClick("/company")}>
                    <Typography variant="body2" textAlign="center">
                      Register Company
                    </Typography>
                  </MenuItem>
                )}
                {companies.length > 0 && (
                  <MenuItem
                    onClick={() => handleMenuItemClick("/posted-company-jobs")}
                  >
                    <Typography variant="body2" textAlign="center">
                      {companies[0]?.name}
                    </Typography>
                  </MenuItem>
                )}

                <MenuItem onClick={handleLogout}>
                  <Typography variant="body2" textAlign="center">
                    Logout
                  </Typography>
                </MenuItem>
              </Menu>
            </Box>
          </Grid>
        </Grid>
      </Toolbar>
    </AppBar>
  );
};

export default withAuth(NavigationBar);
