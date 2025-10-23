import React from "react";

import styles from "./Button.module.css";

const Button = ({ text, fontSize, backgroundColor, color, width, height, borderRadius, padding, border, margin, onClick, disabled, type}) => {

  const buttonStyle = {
    backgroundColor: !disabled ? backgroundColor : "#757575",
    color: color || "#08111F" ,
    borderRadius: borderRadius || "6px",
    border: border || "none",
    width: width,
    height: height,
    padding: padding,
    fontSize: fontSize,
    margin: margin || "0px"
  };

  return (
    <button style={buttonStyle} onClick={onClick} className={styles.button} disabled={disabled} type={type}>
      {text}
    </button >
  )
};

export default Button;