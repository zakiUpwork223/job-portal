import React from "react";

import Image from "next/image";
import styles from "./QucikGuide.module.css";
import aero from "../../../_assets/svg/arrow-small-right.svg";

const Step = ({ count, heading, subHeading }) => {
  return (
    <div className={styles.stepWraper}>
      <div className={styles.count}>{count}</div>
      <div className={styles.contentWraper}>
        <div className={styles.headAero}>
          <h4 className={styles.heading1}>{heading}</h4>
          <Image
            src={aero}
            className={styles.svg}
            alt=""
          />
        </div>
        <p className={styles.para}>{subHeading}</p>
      </div>
    </div>
  )
};

export default Step;