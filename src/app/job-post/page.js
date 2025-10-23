"use client";
import React from "react";
import JobPostForm from "./_components/JobPostForm";
import { withAuth } from "../../../lib/redux/withAuth";

const JobPost = () => {
  return (
    <>
      <JobPostForm />
    </>
  );
};

export default withAuth(JobPost);
