import React from "react";

import styles from "./PackageCard.module.css";
import Image from "next/image";
import Button from "../button/Button";

const PackageCard = ({ logo, domain, presentedBy, discription, price }) => {
  return (
    <div className={styles.card}>
      <Image src={logo} className={styles.logo} alt="" />
      <p className={styles.p1}>{domain}</p>
      <p className={styles.p2}>{presentedBy}</p>
      <p className={styles.p3}>{discription}</p>
      <div className={styles.btnWraperDiv}>
        <Button
          text="Apply"
          backgroundColor="var(--bg-green-3)"
          fontSize="12px"
          color="var(--text-primary-1)"
          borderRadius="0px"
          border="none"
          width="100%"
          padding="0"
          height="44px"
          margin="20px 0 15px"
        />
        <div className={styles.btnWraper}>
          <Button
            text="Fulltime"
            backgroundColor="var(--bg-green-4)"
            fontSize="10px"
            color="var(--bg-green-3)"
            borderRadius="0px"
            border="none"
            width="44%"
            padding="0"
            height="40px"
          />
          <Button
            text="Senior level"
            backgroundColor="var(--bg-green-4)"
            fontSize="10px"
            color="var(--bg-green-3)"
            borderRadius="0px"
            border="none"
            width="44%"
            padding="0"
            height="40px"
          />
        </div>
      </div>
      <p className={styles.price}>${price}<span>/year</span></p>
    </div>
  )
};

export default PackageCard;