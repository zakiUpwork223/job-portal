import React from "react";

import Image from "next/image";
import styles from "./BestTallent.module.css";
import Tallent from "@/app/_assets/png/tallent.png";

const employies_data = [
  {
    profile: Tallent,
    rating: "4.4",
    name: "Naseer Rasheed",
    experience: "28",
    designation: "UI/UX Designer"
  },
  {
    profile: Tallent,
    rating: "4.4",
    name: "Naseer Rasheed",
    experience: "28",
    designation: "UI/UX Designer"
  },
  {
    profile: Tallent,
    rating: "4.4",
    name: "Naseer Rasheed",
    experience: "28",
    designation: "UI/UX Designer"
  },
  {
    profile: Tallent,
    rating: "4.4",
    name: "Naseer Rasheed",
    experience: "28",
    designation: "UI/UX Designer"
  },
  {
    profile: Tallent,
    rating: "4.4",
    name: "Naseer Rasheed",
    experience: "28",
    designation: "UI/UX Designer"
  },
  {
    profile: Tallent,
    rating: "4.4",
    name: "Naseer Rasheed",
    experience: "28",
    designation: "UI/UX Designer"
  },
  {
    profile: Tallent,
    rating: "4.4",
    name: "Naseer Rasheed",
    experience: "28",
    designation: "UI/UX Designer"
  }
];




const BestTallent = () => {
  return (
    <div className={styles.bestTallent}>
      <h1 className={styles.heading}>Find The Best Talent</h1>
      <div className={styles.tallentCardWraper}>
        {employies_data.map((item) => (<div className={styles.card} key={item}>
          <Image
            src={item.profile}
            className={styles.prifilePic}
            alt=""
          />
          <div className={styles.rating}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="23" viewBox="0 0 24 23" fill="none">
              <path d="M12 0.956543L14.6942 9.24834H23.4127L16.3593 14.373L19.0534 22.6647L12 17.5401L4.94658 22.6647L7.64074 14.373L0.587322 9.24834H9.30583L12 0.956543Z" fill="#FDB800" />
            </svg>
            {item.rating}
          </div>
          <p className={styles.designation}>{item.designation}</p>
          <p className={styles.name}>{item.name}</p>
          <p className={styles.experience}>{item.experience} Years old</p>
        </div>))}
      </div>

    </div>
  )
};

export default BestTallent;