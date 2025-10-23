"use client";
import React, { useEffect, useState } from "react";
import AdsEvents from "../event-detail/_components/AdsEvents";
import { Box, CircularProgress } from "@mui/material";
import ConnectionsList from "./_components/Connections";
import SearchRightPanel from "../generic-search/_components/SearchRightPanel";
import { useDispatch } from "react-redux";
import { getConnectedUsers } from "../../../lib/redux/slices/userSlice/userThunk";
import { Container } from "@mui/system";
import Image from "next/image";

const ConnectionScreen = () => {
  const dispatch = useDispatch();

  const [connectedUsers, setConnectedUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const fetchConnections = async () => {
      try {
        const response = await dispatch(getConnectedUsers());
        setConnectedUsers(response?.payload);
        setLoading(false);
      } catch (error) {
        setLoading(false);
        setFailed(true);
      }
    };

    fetchConnections();
  }, [dispatch]);

  return (
    <Box sx={{ width: "80%", margin: "auto", marginTop: "80px" }}>
      {loading ? (
        <Box>
          <Container
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "100vh",
            }}
          >
            <CircularProgress />
          </Container>
        </Box>
      ) : failed ? (
        <Box sx={{ textAlign: "center" }}>
          <Image src={"/error.png"} alt="Error" />
        </Box>
      ) : (
        <Box sx={{ display: "flex", gap: 1 }}>
          <Box sx={{ width: "75%" }}>
            <ConnectionsList connectedUsers={connectedUsers} />
          </Box>
          <Box sx={{ width: "25%" }}>
            <SearchRightPanel />
            {/* <AdsEvents />
          <br />
          <AdsEvents /> */}
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default ConnectionScreen;
