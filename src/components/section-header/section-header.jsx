import React from "react";
import "./section-header.css";

function SectionHeader({ title, desc }) {
  return (
    <div className="section-header">
      <h3>{title}</h3>
      <h6>{desc}</h6>
    </div>
  );
}

export default SectionHeader;
