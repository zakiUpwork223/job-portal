"use client";
import React, { useState } from "react";

import styles from "../styles/JobDetails.module.css";
import Image from "next/image";
import location from "@/app/_assets/dashboard/svg/location-icon.svg";
import eye from "@/app/_assets/dashboard/svg/eye-icon.svg";
import user from "@/app/_assets/dashboard/svg/user-icon.svg";
import clock from "@/app/_assets/dashboard/svg/clock-icon.svg";
import Logo from "@/app/_assets/svg/company-icon.svg";
import Button from "@/app/_components/button/Button";
import ContactInfo from "../_components/Modals/ContactInfo";

const JobDetails = () => {
  const [modalstate, setModalState] = useState(false);
  const handleOpenModal = () => setModalState(true);
  const handleCloseModal = () => setModalState(false);

  return (
    <div>
      <div className={styles.jobDetails}>
        <div className={styles.jobDetailsCard}>

          <div >
            <h2>Backend Developer</h2>
            <div className={styles.companyby}>Apple, Inc.</div>
            <p>
              We provide you to expand your skill here. Improve yourself with us and be the best version you
            </p>
            <div className={styles.details}>
              <span className={styles.iconWrap}>
                <Image
                  src={eye}
                  alt=""
                  className={styles.logos}
                />
                Views</span>
              <span className={styles.iconWrap}>
                <Image
                  src={location}
                  alt=""
                  className={styles.logos}
                />Pakistan</span>
              <span className={styles.iconWrap}>
                <Image
                  src={clock}
                  alt=""
                  className={styles.logos}
                />23 day remaining</span>
              <span className={styles.iconWrap}>
                <Image
                  src={user}
                  alt=""
                  className={styles.logos}
                />4 Applicants </span>
            </div>
            <div className={styles.skills}>
              <h3>Skills</h3>
              <div className={styles.skillDiv}>
                <div className={styles.skill}>UI</div>
                <div className={styles.skill}>Android</div>
                <div className={styles.skill}>iOS</div>
                <div className={styles.skill}>javascript</div>
                <div className={styles.skill}>Sketch</div>
              </div>
            </div>
            <div className={styles.requirments}>
              <h3>Requirements </h3>
              <div className={styles.info}>
                <span>Availability:</span>
                <span className={styles.infoDetail}>Hourly</span>
              </div>
              <div className={styles.info}>
                <span>Experience level:</span>
                <span className={styles.infoDetail}>( 3 - 5 years )</span>
              </div>
              <div className={styles.info}>
                <span>Language:</span>
                <span className={styles.infoDetail}>English</span>
              </div>
            </div>
          </div>
          <div className={styles.rightSec}>
            <div className={styles.logoContainer}>
              <Image
                src={Logo}
                alt=""
                className={styles.companylogo}
              />
              <div className={styles.pkgPrice}>$35/hr</div>
              <div>45% reply rate</div>
            </div>
            <Button
              text="Apply for this job"
              border="none"
              backgroundColor="var(--bg-green-3)"
              color="var(--text-primary-1)"
              padding="15px 50px"
              onClick={handleOpenModal}
            />
          </div>
        </div>
      </div>
      <ContactInfo handleClose={handleCloseModal} open={modalstate} />
    </div>
  )
};

export default JobDetails;