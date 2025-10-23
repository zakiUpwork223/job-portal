"use client";
import AuthOverview from "../_components/authOverview/AuthOverview";
import styles from "./ResetPassword.module.css";
import ResetPassword from "./_components/ResetPassword";

const ResetPass = () => {
  return (
    <div className={styles.login}>
      <AuthOverview title="Reset Password" line="Recover your account." />
      <ResetPassword />
    </div>
  );
};

export default ResetPass;
