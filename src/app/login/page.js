"use client";
import React, { useState } from "react";
import AuthOverview from "../_components/authOverview/AuthOverview";
import LoginCredentials from "./_components/LoginCredentials";
import ForgotPassword from "./_components/ForgotPassword";
import styles from "./Login.module.css";

const Login = () => {
  const [isForgotPassword, setIsForgotPassword] = useState(false);

  return (
    <div className={styles.login}>
      {!isForgotPassword ? (
        <>
          <AuthOverview title="Sign In" line="Login into your account." />
          <LoginCredentials onClick={() => setIsForgotPassword(true)} />
        </>
      ) : (
        <>
          <AuthOverview title="Forgot Password?" line="Recover your account." />
          <ForgotPassword />
        </>
      )}
    </div>
  );
};

export default Login;
