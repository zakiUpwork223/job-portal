import React from "react";

import Image from "next/image";
import styles from "../CreateAccount.module.css";
import Button from "../../_components/button/Button";
import Profile from "@/app/_assets/svg/user_Profile.svg";

const ViewDetails = ({fullName,email }) => {
  return (
    <div className={styles.viewDetails}>
      <div className={styles.userDetails}>
        <Image
          src={Profile}
          alt=""
          className={styles.profile2} />
        <p>{fullName}</p>
      </div>
      <div className={styles.userData}>
        <div className={styles.infoBlock}>
          <p>Email</p>
          <div>{email}</div>
        </div>
        <div className={styles.infoBlock}>
          <p>Phone</p>
          <div>+92 3336541523</div>
        </div>
        <div className={styles.infoBlock}>
          <p>Bio</p>
          <div className={styles.bio}>Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum
            Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum
            Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum</div>
        </div>
        <p className={styles.moreInfo}><a> More Info </a></p>
      </div>
      <div className={styles.btn}>
        <Button
          text="Jobs Find"
          color="var(--text-primary-1)"
          backgroundColor="var(--bg-green-1)"
          borderRadius="40px"
          width="100%"
        />
      </div>
    </div>
  )
};

export default ViewDetails;