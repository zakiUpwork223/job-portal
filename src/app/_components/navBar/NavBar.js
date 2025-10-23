import React from "react";

import styles from "./NavBar.module.css";
import Link from "next/link";
import Button from "../button/Button";
import Image from "next/image";
import Logo from "../../../../public/logo1.png"

const NavBar = () => {
  return (

    <nav className={styles.navBar}>
      <Image
        style={{ width: "170px", height: "auto" }}
        src={Logo}
        alt="Logo"
        className={styles.logo}
      />
      <div className={styles.btnsWraper}>
        <Link href="/login">
          <Button
            text="Login"
            backgroundColor="#CDECDB"
            borderRadius="18px"
            border="1px solid #CDECDB"
            margin="0 10px 0 0"
            color="#016B36"

          />
        </Link>
        <Link href="/createAccount">
          <Button
            text="Create an Account"
            backgroundColor="#CDECDB"
            borderRadius="18px"
            color="#016B36"
          />
        </Link>
      </div>
    </nav>
  );
};

export default NavBar;
