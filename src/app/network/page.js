"use client";
import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Sidepage from "./_components/Sidepage";
import PeopleRequest from "./_components/PeopleRequest";
import Suggestion from "./_components/Suggestion";
import { useDispatch } from "react-redux";
import { getConnectionRequests } from "../../../lib/redux/slices/userSlice/userThunk";
import { getApprovedConnections } from "../../../lib/redux/slices/userSlice/userThunk";

const Network = () => {
  const disptach = useDispatch();
  const [getData, setGetData] = useState(false);
  const [connectionRequests, setConnectionRequests] = useState();
  const [approvedConnections, setApprovedConnections] = useState();

  useEffect(() => {
    const fetchRequests = async () => {
      const response = await disptach(getConnectionRequests());
      setConnectionRequests(response?.payload);
    };
    const fetchApproved = async () => {
      const response = await disptach(getApprovedConnections());
      setApprovedConnections(response?.payload);
    };

    fetchRequests();
    fetchApproved();
  }, [getData]);

  return (
    <Box sx={{ width: "80%", marginTop: "80px" }}>
      <Box sx={{ display: "flex", gap: "5px" }}>
        <Box sx={{ width: "20%" }}>
          {" "}
          <Sidepage />{" "}
        </Box>
        <Box sx={{ width: "80%" }}>
          <PeopleRequest
            connectionRequests={connectionRequests}
            approvedConnections={approvedConnections}
            setGetData={() => setGetData(!getData)}
          />
          {/* <br />
          <Suggestion /> */}
        </Box>
      </Box>
    </Box>
  );
};

export default Network;
