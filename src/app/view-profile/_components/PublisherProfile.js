import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { CardActionArea, Grid } from "@mui/material";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { Divider } from "@mui/material";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import socket from "../../../../lib/services/socket";

const ActionAreaCard = ({
  userData,
  education,
  workData,
  isUserProfile,
  sentRequests,
  connectionRequests,
  setGetData,
}) => {
  console.log("requests sent ", sentRequests);
  console.log("connectionRequests ", connectionRequests);
  const router = useRouter();
  const myProfile = useSelector((state) => state.user.userProfile);
  const myConnections = useSelector((state) => state.user.userConnections);

  const isMyConnection = (array, id) => {
    for (const item of array) {
      if (item.recieverId === id || item.requesterId === id) {
        return true;
      }
    }
    return false;
  };

  const didSentRequest = (array, id) => {
    console.log("array is ", array);
    for (const item of array) {
      if (item.reciever.id === id) {
        return true;
      }
    }
    return false;
  };

  const hasReceivedRequest = (array, id) => {
    console.log("array is ", array);
    for (const item of array) {
      if (item.requester.id === id) {
        return true;
      }
    }
    return false;
  };

  const isConnetion = isMyConnection(myConnections, userData?.id);
  const didRequestSent = didSentRequest(sentRequests, userData?.id);
  const didReceiveRequest = hasReceivedRequest(
    connectionRequests,
    userData?.id
  );
  console.log("My connection", isConnetion);
  console.log("Sent connection Request", didRequestSent);
  console.log("Received connection Request", didReceiveRequest);

  const handleAcceptConnection = (requesterId) => {
    socket.emit("approve_connection_request", {
      requesterId: requesterId,
      recieverId: myProfile?.id,
      userId: myProfile?.id,
    });
    setGetData();
  };

  const handleButtonClick = () => {
    if (isConnetion) {
      router.push(
        `/messages?receiverId=${userData?.id}&senderId=${myProfile?.id}`
      );
    } else if (didReceiveRequest) {
      handleAcceptConnection(userData?.id);
    } else {
      socket.emit("send_connection_request", {
        userId: myProfile?.id,
        recieverId: userData?.id,
      });
      setGetData();
    }
  };
  const calculateDateDifference = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);

    let yearDiff = end.getFullYear() - start.getFullYear();
    let monthDiff = end.getMonth() - start.getMonth();

    if (yearDiff === 0) {
      if (monthDiff === 0) {
        return "Less than 1 month";
      } else {
        return `${monthDiff} month${monthDiff > 1 ? "s" : ""}`;
      }
    } else {
      if (monthDiff < 0) {
        yearDiff--;
        monthDiff += 12;
      }
      if (monthDiff === 0) {
        return yearDiff > 1 ? `${yearDiff} years` : `${yearDiff} year`;
      } else {
        return yearDiff > 1
          ? `${yearDiff} years and ${monthDiff} months`
          : `${yearDiff} year and ${monthDiff} months`;
      }
    }
  };

  return (
    <Box>
      <Card>
        <Box>
          <CardMedia
            component="img"
            height="144.36px"
            image={userData?.cover || "profile-cover.svg"}
            alt="profile cover"
          />
          <CardContent>
            <Box sx={{ display: "flex" }}>
              <Box
                sx={{
                  position: "relative",
                }}
              >
                <Box
                  sx={{
                    width: "15px",
                    height: "15px",
                    border: "2px solid white",
                    borderRadius: "12px",
                    background: "#20C877",
                    position: "absolute",
                    bottom: 80,
                    right: 5,
                    zIndex: "4",
                  }}
                ></Box>
                <Avatar
                  alt="Remy Sharp"
                  src={userData?.avatar}
                  sx={{
                    width: "106.93px",
                    height: "106.93px",
                    bottom: 70,
                  }}
                />
              </Box>

              <Grid
                container
                justifyContent={"space-between"}
                sx={{ pl: "14.26px" }}
              >
                <Grid item>
                  <Typography
                    component="div"
                    sx={{
                      fontFamily: "Poppins",
                      fontWeight: "700",
                      fontSize: "21.39px",
                      mb: 0,
                    }}
                  >
                    {userData?.name}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      fontFamily: "Poppins",
                      fontWeight: "400",
                      fontSize: "12.48px",
                    }}
                  >
                    {userData?.headTitle}
                  </Typography>
                </Grid>
              </Grid>
            </Box>
            {/* {isUserProfile && (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "end",
                }}
              >
                <Button
                  variant="contained"
                  // onClick={() => {}}
                  sx={{
                    width: "100px",
                    height: "35px",
                    backgroundColor: didRequestSent ? "grey" : "#016C36",
                    fontSize: "18px",
                    borderRadius: "24px",
                    textTransform: "none",
                    "&:first-letter": {
                      textTransform: "uppercase",
                    },
                  }}
                  disabled={didRequestSent}
                  onClick={handleButtonClick}
                >
                  {isConnetion
                    ? "Message"
                    : didRequestSent
                    ? "Pending"
                    : didReceiveRequest
                    ? "Accept"
                    : "Connect"}
                </Button>
              </Box>
            )} */}
          </CardContent>
        </Box>
      </Card>

      <Card sx={{ mt: 4, boxShadow: 3, borderRadius: 2 }}>
        <CardContent sx={{ p: 0 }}>
          <Box sx={{ height: "50px" }}>
            <Typography
              sx={{
                fontWeight: "600",
                fontSize: "15px",
                color: "#1E293B",
                pt: 2,
                pl: 1.5,
              }}
            >
              About Me
            </Typography>
          </Box>
          <Divider />
          <Box sx={{ pl: 1.3119, pt: 5.0956 }}>
            <Typography
              color="text.primary"
              sx={{ fontSize: "10.693px", fontWeight: "600" }}
            >
              BIO
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ fontSize: "12.476px" }}
            >
              {userData?.bio}
            </Typography>
            <Typography
              color="text.primary"
              sx={{ fontSize: "10.693px", mt: "23.54px", fontWeight: "600" }}
            >
              POSITION
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ fontSize: "12.476px" }}
            >
              {userData?.headTitle}
            </Typography>
            <Box
              sx={{
                display: "flex",
                mt: "24.9px",
                width: "80%",
                justifyContent: "space-between",
              }}
            >
              {userData?.phone && (
                <Box>
                  <Typography
                    color="text.primary"
                    sx={{ fontSize: "10.693px", fontWeight: "600" }}
                  >
                    PHONE
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ fontSize: "12.476px" }}
                  >
                    {userData?.phone}
                  </Typography>
                </Box>
              )}
              {/* <Box>
                <Typography
                  color="text.primary"
                  sx={{ fontSize: "10.693px", fontWeight:"600" }}
                >
                  DATE OF BIRTH
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontSize: "12.476px" }}
                >
                  01.10.1997
                </Typography>
              </Box> */}
              <Box>
                <Typography
                  color="text.primary"
                  sx={{ fontSize: "10.693px", fontWeight: "600" }}
                >
                  EMAIL
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontSize: "12.476px" }}
                >
                  {userData?.email}
                </Typography>
              </Box>
              {userData?.city && (
                <Box>
                  <Typography
                    color="text.primary"
                    sx={{ fontSize: "10.693px", fontWeight: "600" }}
                  >
                    LOCATION
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ fontSize: "12.476px" }}
                  >
                    {userData?.city}, {userData?.country}
                  </Typography>
                </Box>
              )}
            </Box>
          </Box>
        </CardContent>
      </Card>

      <Card sx={{ mt: 4, boxShadow: 3, borderRadius: 2 }}>
        <CardContent sx={{ p: 0 }}>
          <Box sx={{ height: "50px" }}>
            <Typography
              sx={{
                fontWeight: "600",
                fontSize: "15px",
                color: "#1E293B",
                pt: 2,
                pl: 1.5,
              }}
            >
              Experience
            </Typography>
          </Box>
          <Divider />

          {workData?.length > 0 &&
            workData.map((item) => (
              <Box sx={{ pl: 1.3119, pt: 5.0956 }} key={item?.id}>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    fontSize: "10.693px",
                    color: "#687995",
                    float: "right",
                    pr: 2,
                  }}
                >
                  {item?.startTime} -{" "}
                  {item?.endTime ? item?.endTime : "Present"}{" "}
                  {`( ${calculateDateDifference(
                    item?.startTime,
                    item?.endTime ? item?.endTime : new Date()
                  )} )`}{" "}
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "poppins",
                    fontWeight: "700",
                    fontSize: "11.451px",
                    lineHeight: "21.39px",
                    color: "#1E293B",
                  }}
                >
                  {item?.companyName}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontSize: "10.693px", color: "#687995" }}
                >
                  {item?.jobTitle}
                </Typography>
              </Box>
            ))}
        </CardContent>
      </Card>

      <Card sx={{ mt: 4, boxShadow: 3, borderRadius: 2 }}>
        <CardContent sx={{ p: 0 }}>
          <Box sx={{ height: "50px" }}>
            <Typography
              sx={{
                fontWeight: "600",
                fontSize: "15px",
                color: "#1E293B",
                pt: 2,
                pl: 1.5,
              }}
            >
              Education
            </Typography>
          </Box>
          <Divider />
          {education?.length > 0 &&
            education?.map((item, index) => (
              <Box sx={{ pl: 1.3119, pt: 5.0956 }} key={index}>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    fontSize: "10.7px",
                    color: "#687995",
                    float: "right",
                    pr: 2,
                  }}
                >
                  {item?.startTime} - {item?.endTime}{" "}
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "poppins",
                    fontWeight: "700",
                    fontSize: "11.5px",
                    lineHeight: "21.4px",
                    color: "#1E293B",
                  }}
                >
                  {item?.institute}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontSize: "10.693px", color: "#687995" }}
                >
                  {item?.degree}
                </Typography>
                {/* <Typography
                variant="body2"
                color="text.secondary"
                sx={{ fontSize: "12.476px" }}
              >
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspen
                disse var ius enim in eros elementum tristique. Duis cursus, mi
                quis viverra ornare, eros dolo interdum nulla, ut commodo diam
                libero vitae erat. Amet, consectetur adipiscing elit. Suspen
                disse var ius enim in eros elementum tristique. Duis cursus, mi
                quis viverra ornare, eros dolo interdum nulla, ut commodo diam
                libero vitae erat.
              </Typography> */}
              </Box>
            ))}
        </CardContent>
      </Card>
    </Box>
  );
};

export default ActionAreaCard;
