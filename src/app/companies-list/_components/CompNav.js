"use client";
import React from "react";
import { useState } from "react";
import styles from "./CompNav.module.css";
import Image from "next/image";
import Box from "@/app/_assets/svg/box-icon.svg";
import List from "@/app/_assets/svg/list-icon.svg";
import { FormControlLabel, Switch } from "@mui/material";

const CompNav = () => {
  const [checked, setChecked] = useState(false);

  const handleToggle = () => {
    setChecked(!checked);
  };

  return (
    <div className={styles.header}>
      <p>Showing 45 Company</p>
      <div className={styles.headerOptions}>
        <span>Based your preferences</span>
        <div>
          <FormControlLabel
            control={
              <Switch
                sx={{ color: "green" }}
                checked={checked}
                onChange={handleToggle}
              />
            }
            label="Salary"
          />

          <div className={styles.heroInputDropCon}>
            <select
              className={styles.heroInputDrop}
              aria-label="Default select example"
            >
              <option selected>Newest</option>
              <option value="1">Oldest</option>
            </select>
          </div>
          <Image src={List} alt="" />
          <Image src={Box} alt="" />
        </div>
      </div>
    </div>
  );
};

export default CompNav;
