import React from "react";

import Image from "next/image";
import styles from "./BrowsingJobs.module.css";


const CompanyCard = ({ image, positions, title }) => {
  return (
    <div className={styles.companyCard}>
      <Image
        src={image}
        className={styles.icon}
        alt=""
      />
      <div className={styles.cardContent}>
        <h3>{title}</h3>
        <p>{positions} Open Position </p>
      </div>
    </div>
  )
};


export default CompanyCard;