import React from "react";

import styles from "./JobCategory.module.css";
import Button from "@/app/_components/button/Button";
import JobCard from "./JobCard";
import Programer from "@/app/_assets/png/programmer.png";
import ContentWriter from "../../../_assets/png/contentWriter.png"
import Photographer from "../../../_assets/png/photographer.png"
import DataAnalytics from "../../../_assets/png/dataAnalytics.png"
import Database from "../../../_assets/png/database.png"
import ProjectManager from "../../../_assets/png/PM.png"
import Accounting from "../../../_assets/png/accounting.png"
import UI from "../../../_assets/png/ui.png"

const Job_Category = [
  {
    title: "UI/UX Designer",
    positions: "49",
    image: UI
  },
  {
    title: "Programmer",
    positions: "159",
    image: Programer
  },
  {
    title: "Content Writer",
    positions: "123",
    image: ContentWriter
  },
  {
    title: "Photographer",
    positions: "23",
    image: Photographer
  },
  {
    title: "Data Analyst",
    positions: "34",
    image: DataAnalytics
  },
  {
    title: "Database Engginer",
    positions: "55",
    image: Database
  },
  {
    title: "Project Manager",
    positions: "56",
    image: ProjectManager
  },
  {
    title: "Accounting",
    positions: "78",
    image: Accounting
  }
];

const JobCategory = () => {
  return (
    <div className={styles.categoryParent}>
      <h2 className={styles.heading}>Popular Job Categories</h2>
      <div className={styles.jobCardWraper}>
        {
          Job_Category.map((item) => {
            return <JobCard
              title={item.title}
              position={item.positions}
              image={item.image}
              key={item}
            />
          })
        }
      </div>
      <Button
        text="Explore More"
        backgroundColor="var(--bg-dark)"
        color="var(--text-primary-1)"
      />
    </div>
  )
};

export default JobCategory;