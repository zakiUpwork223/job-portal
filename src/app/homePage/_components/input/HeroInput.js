import React from "react";

import Image from "next/image";
import styles from "./HeroInput.module.css";
import Search from "../../../_assets/svg/search-icon.svg"
import Location from "../../../_assets/svg/location-icon.svg"
import Button from "@/app/_components/button/Button";

const HeroInput = () => {
  return (
    <div className={styles.inputWraper}>
      <div className={styles.searchDiv}>
        <Image
          src={Search}
          className={styles.icon}
          alt=""
        />
        <input className={styles.inputText} type="text" placeholder="Job Title or company" />
      </div>
      <div className={styles.border}></div>
      <div className={styles.heroInputDropCon}>
        <Image
          src={Location}
          alt="location-icon"
          className={styles.heroInputDropIcon}
        />
        <select
          className={styles.heroInputDrop}
          aria-label="Default select example"
        >
          <option selected>Select Country</option>
          <option value="1">USA</option>
          <option value="2">Pakistan</option>
          <option value="3">Dubai</option>
        </select>
      </div>
      <Button
        text="Search Job"
        backgroundColor="var(--bg-green-1)"
        color="var(--text-primary-1)"
        borderRadius="6px"
        border="none"
      />
    </div>
  )
};
export default HeroInput;