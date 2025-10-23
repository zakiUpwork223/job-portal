import React from "react";

import Image from "next/image";
import styles from "./NewJourney.module.css";
import Button from "@/app/_components/button/Button";
import JourneyImage from "@/app/_assets/png/new-journey.png";

const NewJourney = () => {
  return (
    <div className={styles.browsingJobs}>
      <Image
        src={JourneyImage}
        alt="unload image"
        className={styles.image}
      />
      <div className={styles.content}>
        <h1>
          Begin Your New Journey With Us
        </h1>
        <p>
          On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and
          demoralized by the charms of pleasure of the moment, so blinded by desire, that they cannot foresee
          the pain and trouble that are bound to ensue
        </p>
        <Button
          text="Find A Job"
          backgroundColor="var(--bg-green-3)"
          color="var(--text-primary-1)"
          margin="20px 20px 0 0"
          border="1px solid var(--border-dark-1)"
          width="180px"
        />
        <Button
          text="Find A Talent"
          backgroundColor="transparent"
          color="var(--text-primary)"
          margin="20px 0 0 0"
          border="var(--border-dark-1)"
          width="180px"
        />
      </div>
    </div>
  )
};

export default NewJourney;