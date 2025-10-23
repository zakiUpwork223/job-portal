import React from "react";

import "../styles/JobsPage.css";
import Image from "next/image";
import Box from "@/app/_assets/svg/box-icon.svg";
import List from "@/app/_assets/svg/list-icon.svg";
import PackageCard from "@/app/_components/packageCard/PackageCard";
import Logo from "@/app/_assets/svg/company-icon.svg";

const Packages_Array = [
  {
    logo: Logo,
    domain: "Front End Developer",
    presentedBy: "Spotify Technology. co",
    discription: "One of the biggest technology company in the world. We focus on making a big impact.",
    price: "80K"
  },
  {
    logo: Logo,
    domain: "Senior UI/UX Designer",
    presentedBy: "Google, Inc.",
    discription: "Biggest Technology company in the world needed your skill set to contribute to our company.",
    price: "200K"
  },
  {
    logo: Logo,
    domain: "Backend Developer",
    presentedBy: "Apple, Inc.",
    discription: "We provide you to expand your skill here. Improve yourself with us and be the best version you",
    price: "96K"
  },
  {
    logo: Logo,
    domain: "Front End Developer",
    presentedBy: "Spotify Technology. co",
    discription: "One of the biggest technology company in the world. We focus on making a big impact.",
    price: "80K"
  },
  {
    logo: Logo,
    domain: "Senior UI/UX Designer",
    presentedBy: "Google, Inc.",
    discription: "Biggest Technology company in the world needed your skill set to contribute to our company.",
    price: "200K"
  },
  {
    logo: Logo,
    domain: "Backend Developer",
    presentedBy: "Apple, Inc.",
    discription: "We provide you to expand your skill here. Improve yourself with us and be the best version you",
    price: "96K"
  }
]

const JobsPage = () => {
  return (
    <div className="jobPage">
      <div className="JobPackages">
        <div className="header">
          <p>Showing  20 result of “Development”</p>
          <div className="headerOptions">
            <span>Based on your preferences</span>
            <div>
              <Image
                src={Box} alt="" />
              <Image
                src={List} alt="" />
              <span>Sort by:</span>
              <div className="heroInputDropCon">
                <select
                  className="heroInputDrop"
                  aria-label="Default select example"
                >
                  <option selected>Newest</option>
                  <option value="1">Oldest</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <div className="cardWraper">
          {
            Packages_Array.map((item) => {
              return <PackageCard
                logo={item.logo}
                domain={item.domain}
                presentedBy={item.presentedBy}
                discription={item.discription}
                price={item.price}
                key={item}
              />
            })
          }
        </div>
      </div>
    </div>
  );
}

export default JobsPage