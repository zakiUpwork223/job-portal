import React from "react";

import Image from "next/image";
import styles from "./JobCategory.module.css";



const JobCard = ({ title, position, image }) => {
  return (
    <div className={styles.cardContainer}>
      <div className={styles.imageContainer}>
        <Image
          src={image}
          className={styles.icon}
          alt=""
        />
      </div>
      <div className={styles.cardContent}>
        <h3>{title}</h3>
        <p>{position} Open Position </p>
      </div>
    </div>
  )
};

export default JobCard;