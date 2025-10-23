import React from "react";

import styles from "./BrowsingJobs.module.css";
import Button from "@/app/_components/button/Button";
import CompanyCard from "./CompanyCard";
import Image from "@/app/_assets/svg/corporate.svg";

const Company_Category = [
  {
    title: "Corporate",
    positions: "159",
    image: Image
  },
  {
    title: "Corporate",
    positions: "159",
    image: Image
  },
  {
    title: "Corporate",
    positions: "159",
    image: Image
  },
  {
    title: "Corporate",
    positions: "159",
    image: Image
  },
  {
    title: "Corporate",
    positions: "159",
    image: Image
  },
  {
    title: "Corporate",
    positions: "159",
    image: Image
  }
];


const BrowsingJobs = () => {
  return (
    <div className={styles.browsingJobs}>
      <div className={styles.content}>
        <h1>
          Job By Browsing World Best Companies
        </h1>
        <p>
          I will give you a complete account of the system, and expound the actual teachings of the great
          explorer of the truth, the master-builder of human happiness. No one rejects
        </p>
        <p>
          dislikes, or avoids pleasure itself, because it is pleasure, but because those who do not know how
          to pursue pleasure rationally encounter consequences that are extremely painful
        </p>
        <Button
          text="Browse All Companies"
          backgroundColor="var(--bg-dark)"
          color="var(--text-primary-1)"
          margin="20px 0 0 0"
        />
      </div>
      <div className={styles.cardMaper}>
        {Company_Category.map((item) => {
          return <CompanyCard
            image={item.image}
            title={item.title}
            positions={item.positions}
            key={item}
          />
        })}
      </div>
    </div>
  )
};


export default BrowsingJobs;