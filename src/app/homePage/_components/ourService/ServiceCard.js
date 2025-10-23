import React from "react";

import Image from "next/image";
import styles from "./OurServices.module.css";

const ServiceCard = ({ title, discription, image }) => {
  return (
    <div className={styles.serviceCard}>
      <Image
        src={image}
        className={styles.icon}
        alt=""
      />
      <div className={styles.ServiceCardContent}>
        <h3>{title}</h3>
        <p>{discription}</p>
      </div>
    </div>
  )
};

export default ServiceCard;