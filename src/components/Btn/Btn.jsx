import React from "react";
import "./Btn.css";

export default function Btn({ children, style, ...rest }) {
  return (
    <button {...rest} className="btn" style={style}>
      {children}
    </button>
  );
}
