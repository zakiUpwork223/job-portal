import React from "react";

import styles from "./Input.module.css";

const Input = ({
  labelFont, fontColor, label,
  type, placeholder, backgroundColor, color, margin, width, borderRadius, padding, border, onChange, required, disabled }) => {

  const inputStyle = {
    backgroundColor: backgroundColor || "transparent",
    color: color || "#08111F",
    borderRadius: borderRadius,
    border: border || "var(--border-lite-1)",
    width: width || "100%",
    margin: margin || "0",
    padding: padding
  };

  const labelStyle = {
    fontSize: labelFont,
    color: fontColor || "#08111F",
  }

  return (
    <div>
      <label style={labelStyle} className={styles.label}>{label}</label>
      <input type={type} style={inputStyle} onChange={onChange} className={styles.input} placeholder={placeholder} required={required} disabled={disabled}/>
    </div>
  )
};

export default Input;