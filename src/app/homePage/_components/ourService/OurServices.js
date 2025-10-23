import React from "react";

import Image from "next/image";
import styles from "./OurServices.module.css";
import ui from "@/app/_assets/png/ui.png";
import Button from "@/app/_components/button/Button";
import ManyCompany from "@/app/_assets/png/many-company.png";
import Profile from "@/app/_assets/png/live-profile.png";
import ServiceCard from "./ServiceCard";

const Service_Array = [
  {
    title: "Special expa rates",
    discription: "Very tempting both  in terms",
    image: Profile
  },
  {
    title: "Special expa rates",
    discription: "Very tempting both  in terms",
    image: Profile
  },
  {
    title: "Special expa rates",
    discription: "Very tempting both  in terms",
    image: Profile
  },
  {
    title: "Special expa rates",
    discription: "Very tempting both  in terms",
    image: Profile
  },
]

const OurServices = () => {
  return (
    <div className={styles.browsingJobs}>
      <div className={styles.imageComponentWraper}>
        <Image
          src={ManyCompany}
          alt="unload image"
          className={styles.image}
        />
        {/* hired prople  */}
        <div className={styles.hiredComponent}>
          <p>20k+</p>
          <span>People got hired</span>
        </div>
        {/* job CArd  */}
        <div className={styles.cardContainer}>
          <div className={styles.imageContainer}>
            <Image
              src={ui}
              className={styles.icon}
              alt=""
            />
          </div>
          <div className={styles.cardContent}>
            <h3>UI/UX Designer</h3>
            <p>159 Open Position</p>
          </div>
          <Button
            text="Apply Now"
            backgroundColor="transparent"
            border="var(--border-dark-1)"
            color="var(--text-primary)"
            fontSize="14px"
            borderRadius="6px"
            padding="10px 20px"
          />
        </div>
        {/* Live Chat Section  */}
        <div className={styles.liveChat}>
          <p className={styles.live}>Live
            <svg xmlns="http://www.w3.org/2000/svg" width="8" height="9" viewBox="0 0 8 9" fill="none">
              <circle cx="4" cy="4.24072" r="4" fill="#4AE115" />
            </svg></p>
          <p>Gain extensive connections and opportunies for success</p>
          <div className={styles.profileBtnWrapper}>
            <div>
              <Image
                src={Profile}
                alt="profile"
                className={styles.user1}
              />
              <Image
                src={Profile}
                alt="profile"
                className={styles.user2}
              />
              <Image
                src={Profile}
                alt="profile"
                className={styles.user2}
              />
              <Image
                src={Profile}
                alt="profile"
                className={styles.user2}
              />
              <div className={styles.unknownUsers}>9+</div>
            </div>
            <Button
              text="Join Now"
              backgroundColor="var(--bg-green-1)"
              color="var(--text-primary-1)"
              padding="10px 20px"
              fontSize="14px"
            />
          </div>
        </div>

      </div>
      <div className={styles.content}>
        <h1>
          We Help Not one, But Many Companies
        </h1>
        <p>
          On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and
          demoralized by the charms of pleasure of the moment, so blinded by desire, that they cannot foresee
          the pain and trouble that are bound to ensue
        </p>
        <div className={styles.ServiceCardWraper}>
          {Service_Array.map((item) => {
            return <ServiceCard
              title={item.title}
              image={item.image}
              discription={item.discription}
              key={item}
            />
          })}
        </div>
      </div>
    </div>
  )
};

export default OurServices;