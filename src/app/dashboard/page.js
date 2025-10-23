"use client";
import React from "react";
import DashboardHome from "./pages/home";
import { withAuth } from "../../../lib/redux/withAuth";

const Dashboard = () => {
  return (
    <div>
      <DashboardHome />
    </div>
  );
};

export default withAuth(Dashboard);
// export default Dashboard;
