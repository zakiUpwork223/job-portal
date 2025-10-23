import React from "react";
import Image from "next/image";
import styles from "./AuthOverview.module.css";

const AuthOverview = ({ title, line, showSignupImage, showPasswordImage }) => {
  let backgroundImage;
  let contentText;
  let contentSubline;

  if (showSignupImage) {
    backgroundImage = "/user_Profile.svg";
    contentText = "Sign Up";
    contentSubline = "Sign up now and unlock a world of opportunities";
  } else if (showPasswordImage) {
    backgroundImage = "/passwordimage.svg";
    contentText = "Forgot Password";
    contentSubline = "Recover your account.";
  } else {
    backgroundImage = "/loginbg.svg";
    contentText = "Login";
    contentSubline = "The most popular peer to peer lending at SEA";
  }

  const imageWidth = 1920;
  const imageHeight = 1080;

  return (
    <div className={styles.authOverview}>
      <Image
        src={backgroundImage}
        alt="image"
        className={styles.image}
        width={imageWidth}
        height={imageHeight}
      />
      <div className={styles.content}>
        <h2>{title ? title : contentText}</h2>
        <p>{line ? line : contentSubline}</p>
      </div>
    </div>
  );
};

export default AuthOverview;
