import React from "react";

import Image from "next/image";
import styles from "./AboutUs.module.css";
import Profile from "@/app/_assets/png/live-profile.png";

const employies_data = [
  {
    profile: Profile,
    name: "Dulce Rosser",
    discription: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut",
    date: "05 September 2022"
  },
  {
    profile: Profile,
    name: "Dulce Rosser",
    discription: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut",
    date: "05 September 2022"
  },
  {
    profile: Profile,
    name: "Dulce Rosser",
    discription: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut",
    date: "05 September 2022"
  }
];

const AboutUs = () => {
  return (
    <div className={styles.bestTallent}>
      <h1 className={styles.heading}>Find The Best Talent</h1>
      <div className={styles.tallentCardWraper}>
        {
          employies_data.map((item) => (<div className={styles.card} key={item}>
            <div>

              <Image
                src={item.profile}
                className={styles.prifilePic}
                alt=""
              />
              <div className={styles.nameStarWraper}>
                <p className={styles.name}>{item.name}</p>
                <div className={styles.svgs}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="23" viewBox="0 0 24 23" fill="none">
                    <path d="M12 0.956543L14.6942 9.24834H23.4127L16.3593 14.373L19.0534 22.6647L12 17.5401L4.94658 22.6647L7.64074 14.373L0.587322 9.24834H9.30583L12 0.956543Z" fill="#FDB800" />
                  </svg>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="23" viewBox="0 0 24 23" fill="none">
                    <path d="M12 0.956543L14.6942 9.24834H23.4127L16.3593 14.373L19.0534 22.6647L12 17.5401L4.94658 22.6647L7.64074 14.373L0.587322 9.24834H9.30583L12 0.956543Z" fill="#FDB800" />
                  </svg>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="23" viewBox="0 0 24 23" fill="none">
                    <path d="M12 0.956543L14.6942 9.24834H23.4127L16.3593 14.373L19.0534 22.6647L12 17.5401L4.94658 22.6647L7.64074 14.373L0.587322 9.24834H9.30583L12 0.956543Z" fill="#FDB800" />
                  </svg>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="23" viewBox="0 0 24 23" fill="none">
                    <path d="M12 0.956543L14.6942 9.24834H23.4127L16.3593 14.373L19.0534 22.6647L12 17.5401L4.94658 22.6647L7.64074 14.373L0.587322 9.24834H9.30583L12 0.956543Z" fill="#FDB800" />
                  </svg>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="23" viewBox="0 0 24 23" fill="none">
                    <path d="M12 0.956543L14.6942 9.24834H23.4127L16.3593 14.373L19.0534 22.6647L12 17.5401L4.94658 22.6647L7.64074 14.373L0.587322 9.24834H9.30583L12 0.956543Z" fill="#FDB800" />
                  </svg>
                </div>
              </div>
            </div>
            <p className={styles.discription}>{item.discription}</p>
            <p className={styles.date}>{item.date}</p>
          </div>
          ))}
      </div>

    </div>
  )
};

export default AboutUs;