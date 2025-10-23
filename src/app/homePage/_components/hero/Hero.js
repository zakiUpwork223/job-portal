import React from "react";

import styles from "./Hero.module.css";
import HeroInput from "../input/HeroInput";

const Hero = () => {
  return (
    <div className={styles.HeroMain}>
      <div className={styles.heroContent}>
        <h1 className={styles.heading}>
          We Help You Find Your Dream Job
        </h1>
        {/* <p className={styles.subHead}>
          Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis autem vel eum iure
          reprehenderit qui in ea voluptate
        </p> */}
        {/* <HeroInput /> */}
      </div>
    </div>
  )
};

export default Hero;