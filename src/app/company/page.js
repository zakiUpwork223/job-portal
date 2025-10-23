"use client";
import React from "react";
import CompanyForm from "./_components/CompanyForm";
import { withAuth } from "../../../lib/redux/withAuth";

const CreateCompany = () => {
  return <CompanyForm />;
};

export default withAuth(CreateCompany);
