"use client";

import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import MenuIcon from "@mui/icons-material/Menu";
import MenuBookRoundedIcon from "@mui/icons-material/MenuBookRounded";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SearchIcon from "@mui/icons-material/Search";
import SmsRoundedIcon from "@mui/icons-material/SmsRounded";
import WorkSharpIcon from "@mui/icons-material/WorkSharp";
import AppBar from "@mui/material/AppBar";
import Avatar from "@mui/material/Avatar";
import Badge from "@mui/material/Badge";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import InputBase from "@mui/material/InputBase";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { alpha, styled } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import Image from "next/image";
import Link from "next/link";
import * as React from "react";
import { useState, useEffect } from "react";
import {
  getMyProfile,
  getCompanies,
  getEventNotifications,
} from "../../../../../lib/redux/slices/userSlice/userThunk";
import { updateProfileData } from "../../../../../lib/redux/slices/userSlice/userSlice";
import NavbarLogo from "../../../_assets/png/NavbarLogo.png";
import { useDispatch } from "react-redux";
import { logout } from "../../../../../lib/redux/slices/authSlice/authSlice";
import { usePathname, useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { withAuth } from "../../../../../lib/redux/withAuth";
import socket, {
  setupNetworkNotificationListener,
  setupEventNotificationListener,
} from "../../../../../lib/services/socket";
import "../../styles/Home.css";

const pages = ["Home", "Jobs", "Events", "Chat", "Network", "Notifications"];
const icons = [
  <HomeRoundedIcon key="1" />,
  <WorkSharpIcon key="2" />,
  <CalendarMonthRoundedIcon key="3" />,
  <CalendarMonthRoundedIcon key="4" />,
  <MenuBookRoundedIcon key="5" />,
];
const space = " ";
const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.spacing(15),
  backgroundColor: alpha(theme.palette.common.black, 0.075),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: "300px",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(3),
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.up("md")]: {
      width: "20ch",
    },
  },
}));

const appBarStyle = {
  background: "white",
  color: "grey",
};

function ResponsiveAppBar() {
  const dispatch = useDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const myProfile = useSelector((state) => state.user.userProfile);
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [searchText, setSearchText] = useState("");
  const [networkNotificationCount, setNetworkNotificationCount] = useState(0);
  const [messagesNotificationCount, setMessagesNotificationCount] = useState(0);
  const [evetnsNotificationCount, setEventsNotificationCount] = useState(0);

  const isMobile = useMediaQuery("(max-width:900px)");
  const isTablet = useMediaQuery("(max-width:1250px)");
  const [profileData, SetProfileData] = useState({});
  const [companies, SetCompanies] = useState([]);

  const incrementNetworkNotificationCount = () => {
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
    setupNetworkNotificationListener((data) => {
      incrementNetworkNotificationCount();
    });
    setupEventNotificationListener((data) => {
      incrementEventsNotificationCount();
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

  const handleJobsClick = () => {
    console.log("Jobs button clicked");
    router.push("/jobs");
  };

  const handleHomeClick = () => {
    router.push("/dashboard");
  };

  const handleLogout = () => {
    dispatch(logout());
    localStorage.clear();
    // router.push("/login");
    window.location.href = "/login";
  };
  const handleViewProfile = () => {
    router.push("/view-profile");
    setAnchorElUser(null);
  };
  const handleEditProfile = () => {
    router.push("/user");
    setAnchorElUser(null);
  };
  const handleCompany = () => {
    router.push("/company");
    setAnchorElUser(null);
  };
  const handleCompanyNameClick = () => {
    router.push("/company-homepage");
    setAnchorElUser(null);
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

  const iconsBox1 = !isMobile ? (
    <Box sx={{ paddingX: 2, display: "flex", alignItems: "center" }}>
      <IconButton
        size="large"
        aria-label="show new mails"
        color="inherit"
        sx={{
          backgroundColor: "rgba(169, 169, 169, 0.2)",
          borderRadius: "50%",
          width: "40px",
          height: "40px",
          marginRight: "10px",
        }}
      >
        <SmsRoundedIcon style={{ color: "blue" }} />
      </IconButton>
      <IconButton
        size="large"
        aria-label="show new notifications"
        color="inherit"
        sx={{
          backgroundColor: "rgba(169, 169, 169, 0.2)",
          borderRadius: "50%",
          width: "40px",
          height: "40px",
        }}
      >
        <Badge color="error" variant="dot" overlap="circular" badgeContent=" ">
          <NotificationsIcon style={{ color: "blue" }} />
        </Badge>
      </IconButton>
    </Box>
  ) : null;

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = (index) => {
    if (index === 0) {
      router.push("/dashboard");
    } else if (index === 1) {
      router.push("/jobs");
    } else if (index === 2) {
      setEventsNotificationCount(0);
      router.push("/events");
    } else if (index === 3) {
      setMessagesNotificationCount(0);
      router.push("/messages");
    } else if (index === 4) {
      setNetworkNotificationCount(0);
      router.push("/network");
    } else if (index === 5) {
      router.push("/notification");
    }
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const iconsBox2 = !isTablet ? (
    <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
      {pages.map((page, index) => (
        <Button
          key={page}
          onClick={() => handleCloseNavMenu(index)}
          sx={{
            my: 1,
            color: "#8D9DA5",
            display: "flex",
            alignItems: "center", // Vertically align the content
            mr: 3,
            fontFamily: "inherit",
            fontWeight: "inherit",
            letterSpacing: "0.1rem",
            color: "grey",
            textDecoration: "none",
            "&:hover": {
              "& > div > span": {
                color: "blue",
              },
            },
            lineHeight: "1", // Adjust line-height as needed
          }}
        >
          <div
            style={{
              marginRight: "5px",
              display: "flex",
              alignItems: "center",
            }}
          >
            {index === pages.indexOf("Events") &&
              evetnsNotificationCount > 0 && (
                <div
                  style={{
                    background: "red",
                    borderRadius: "50%",
                    color: "white",
                    padding: "5px",
                    fontSize: "12px",
                  }}
                >
                  {evetnsNotificationCount}
                </div>
              )}
            {index === pages.indexOf("Network") &&
              networkNotificationCount > 0 && (
                <div
                  style={{
                    background: "red",
                    borderRadius: "50%",
                    color: "white",
                    padding: "5px",
                    fontSize: "12px",
                  }}
                >
                  {networkNotificationCount}
                </div>
              )}
            {index === pages.indexOf("Chat") &&
              messagesNotificationCount > 0 && (
                <div
                  style={{
                    background: "red",
                    borderRadius: "50%",
                    color: "white",
                    padding: "5px",
                    fontSize: "12px",
                  }}
                >
                  {messagesNotificationCount}
                </div>
              )}
            <span>{icons[index]}</span>
          </div>
          {page}
        </Button>
      ))}
    </Box>
  ) : null;
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);

  return (
    <>
      <Box className="navbar">
        <AppBar position="static" sx={appBarStyle}>
          <Container maxWidth="xl">
            <Toolbar disableGutters>
              <Image
                src={NavbarLogo}
                onClick={handleHomeClick}
                style={{ cursor: "pointer" }}
                alt={
                  <Typography
                    variant="h5"
                    noWrap
                    component="a"
                    href="/"
                    sx={{
                      mr: 0,
                      display: { xs: "none", md: "flex" },
                      fontFamily: "monospace",
                      fontSize: "36px",
                      fontWeight: 600,
                      letterSpacing: "0rem",
                      color: "#08111F",
                      textDecoration: "none",
                    }}
                  >
                    Logo
                  </Typography>
                }
              />

              {/* <Search>
              <SearchIconWrapper>
                <SearchIcon />
              </SearchIconWrapper>
              <StyledInputBase
                placeholder="Search…"
                inputProps={{ "aria-label": "search" }}
              />
            </Search> */}
              <TextField
                sx={{
                  backgroundColor: "#FBFBFB",
                  width: "200px",
                  height: "40px",
                  marginLeft: "30px",
                  border: "1px solid #C2C2C2",
                  borderRadius: "40px",
                  "& .MuiOutlinedInput-notchedOutline": {
                    border: "unset",
                  },
                }}
                value={searchText}
                placeholder="Search..."
                onKeyDown={handleEnterPress}
                onChange={handleSearchChange}
              ></TextField>
              {/* <Button onClick={handleSearchButtonClick}>Search</Button> */}
              <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
                <IconButton
                  size="large"
                  aria-label="account of current user"
                  aria-controls="menu-appbar"
                  aria-haspopup="true"
                  onClick={handleOpenNavMenu}
                  color="inherit"
                >
                  <MenuIcon />
                </IconButton>
                <Menu
                  id="menu-appbar"
                  anchorEl={anchorElNav}
                  anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "left",
                  }}
                  keepMounted
                  transformOrigin={{
                    vertical: "top",
                    horizontal: "left",
                  }}
                  open={Boolean(anchorElNav)}
                  onClose={handleCloseNavMenu}
                  sx={{
                    display: { xs: "block", md: "none" },
                  }}
                >
                  <HomeRoundedIcon />
                  <Link href="/dashboard">
                    <Button
                      variant="text"
                      style={{ color: "black" }}
                      onClick={{ handleHomeClick }}
                    >
                      Home
                    </Button>
                  </Link>
                  <WorkSharpIcon />
                  <Button
                    variant="text"
                    style={{ color: "black" }}
                    onClick={handleJobsClick}
                  >
                    Jobs
                  </Button>
                  <CalendarMonthRoundedIcon />
                  <Button variant="text" style={{ color: "black" }}>
                    Events
                  </Button>
                  <CalendarMonthRoundedIcon />
                  <Button variant="text" style={{ color: "black" }}>
                    Calender
                  </Button>
                  {/* <MenuBookRoundedIcon />
                <Button variant="text" style={{ color: "black" }}>
                  Learning
                </Button> */}
                </Menu>
              </Box>

              {/* <Image
              src={NavbarLogo}
              onClick={handleHomeClick}
              style={{ cursor: "pointer" }}
              alt={
                <Typography
                  variant="h5"
                  noWrap
                  component="a"
                  href="/"
                  sx={{
                    mr: 0,
                    display: { xs: "none", md: "flex" },
                    fontFamily: "monospace",
                    fontSize: "36px",
                    fontWeight: 600,
                    letterSpacing: "0rem",
                    color: "#08111F",
                    textDecoration: "none",
                  }}
                >
                  Logo
                </Typography>
              }
            /> */}
              {iconsBox2}

              {/* {iconsBox1} */}

              <Divider orientation="vertical" variant="middle" flexItem />
              <Box
                sx={{
                  flexGrow: 0,
                  position: "relative",
                  justifyContent: "flex-end",
                }}
              >
                <IconButton>
                  <Avatar alt="Paul Walker" src={profileData.avatar} />
                  <Box sx={{ display: "flex" }}>
                    <Typography
                      sx={{
                        fontSize: "14.5px",
                        color: "#1976D2",
                        marginLeft: "5px",
                      }}
                    >
                      {profileData.name}
                    </Typography>
                    <KeyboardArrowDownIcon onClick={handleOpenUserMenu} />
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
                  <MenuItem onClick={handleViewProfile}>View Profile</MenuItem>
                  <MenuItem onClick={handleEditProfile}>Edit Profile</MenuItem>
                  {/* <MenuItem onClick={handleHomeClick}>Dashboard</MenuItem> */}
                  {companies.length === 0 && (
                    <MenuItem onClick={handleCompany}>
                      Register Company
                    </MenuItem>
                  )}
                  {companies.length > 0 && (
                    <MenuItem onClick={handleCompanyNameClick}>
                      {companies[0]?.name}
                    </MenuItem>
                  )}
                  <MenuItem onClick={handleLogout}>Logout</MenuItem>
                </Menu>
              </Box>
            </Toolbar>
          </Container>
        </AppBar>
      </Box>
    </>
  );
}
// export default ResponsiveAppBar;
export default withAuth(ResponsiveAppBar);
