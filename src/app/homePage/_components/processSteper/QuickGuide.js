import React from "react";

import Image from "next/image";
import styles from "./QucikGuide.module.css";
import Input from "@/app/_components/inputs/Input";
import Step from "./Step";
import Background from "../../../_assets/png/form-bg.png";

const QuickGuide = () => {
  return (
    <div className={styles.quickGuild}>
      <div className={styles.steper}>
        <h1 className={styles.heading}>
          How It’s Work Creative Jobs & Quickly Feature
        </h1>
        <Step
          count="01"
          heading="Register Account"
          subHeading="First, you need to make an account"
        />
        <Step
          count="02"
          heading="Create Resume"
          subHeading="Second, Create a resume for your job"
        />
        <Step
          count="03"
          heading="Find Job"
          subHeading="Third, Search for appropriate job"
        />
        <Step
          count="04"
          heading="Apply Job"
          subHeading="Fourth, apply to the company and wait they accpect your resume"
        />
      </div>
      <div className={styles.formParent}>
        <Image
          src={Background}
          className={styles.bgForm}
          alt=""
        />
        <div className={styles.form}>
          <h3>Create your resume</h3>
          <Input
            type="text"
            placeholder="Full Name"
            borderRadius="6px"
            width="49%"
            margin="0 2% 0 0"
          />
          <Input
            type="email"
            placeholder="Email"
            borderRadius="6px"
            width="49%"
          />
          <Input
            type="text"
            placeholder="Address"
            borderRadius="6px"
            width="69%"
            margin="3% 2% 0 0"
          />
          <Input
            type="number"
            placeholder="Zip Code"
            borderRadius="6px"
            width="29%"
            margin="3% 0 0 0"
          />
          <Input
            type="text"
            placeholder="Experience Job"
            borderRadius="6px"
            margin="3% 0 0 0"
          />
          <Input
            type="text"
            placeholder="Academic School"
            borderRadius="6px"
            margin="3% 0 0 0"
          />
        </div>
      </div>
    </div>
  )
};

export default QuickGuide;