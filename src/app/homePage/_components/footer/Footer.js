import React from "react";

import styles from "./Footer.module.css";
import Button from "@/app/_components/button/Button";
import Search from "../../../_assets/svg/search-logo-white.svg"
import Image from "next/image";
import Logo from "@/app/_assets/svg/logo.svg";

const Footer = () => {
  return (
    <div>
      <div className={styles.footer}>
        <div className={styles.leftSection}>
          <Image
            src={Logo}
            className={styles.logo}
            alt=""
          />
          <div className={styles.inputWraper}>
            <div className={styles.searchDiv}>
              <Image
                src={Search}
                className={styles.icon}
                alt=""
              />
              <input className={styles.inputText} type="email" placeholder="Email address" />
            </div>
            <Button
              text="Search Job"
              backgroundColor="var(--bg-yellow)"
              color="var(--text-primary-1)"
              borderRadius="6px"
              border="none"
              padding="16px 30px"
            />
          </div>
          <p>We build startups from zero</p>
          <div className={styles.contactUs}>
            <div className={styles.contactUsDetails}>
              <span>ContactUs</span>
              <span>jobsportal@example.com</span>
              <span>+012-324-545-66</span>
            </div>
            <div className={styles.locationWraper}>
              <span>Location</span>
              <span>St. Gangnam Uhuy, 8329 NYC</span>
            </div>
          </div>
        </div>
        <div className={styles.listWraper}>
          <ul>
            <li className={styles.listTitle}>Company</li>
            <li className={styles.list}><a href="#">About Us</a></li>
            <li className={styles.list}><a href="#">Why Portal</a></li>
            <li className={styles.list}><a href="#">Testimonial</a></li>
            <li className={styles.list}><a href="#">Promotions</a></li>
            <li className={styles.list}><a href="#">Forum</a></li>
          </ul>
          <ul>
            <li className={styles.listTitle}>Help</li>
            <li className={styles.list}><a href="#">Contact us</a></li>
            <li className={styles.list}><a href="#">Our Job</a></li>
            <li className={styles.list}><a href="#">My Account</a></li>
            <li className={styles.list}><a href="#">My Career</a></li>
          </ul>
          <ul>
            <li className={styles.listTitle}>Jobs</li>
            <li className={styles.list}><a href="#">Graphic Design</a></li>
            <li className={styles.list}><a href="#">Data Analyst</a></li>
            <li className={styles.list}><a href="#">Business Model</a></li>
            <li className={styles.list}><a href="#">Business Manager</a></li>
            <li className={styles.list}><a href="#">Other Jobs</a></li>
          </ul>
        </div>
      </div>
      <div className={styles.copywrites}>
        <span>© 2022 Job Portal. All Rights Reserved. With love by Elmous</span>
      </div>
    </div>
  )
};

export default Footer;