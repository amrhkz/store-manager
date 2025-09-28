"use client";
import React from "react";
import "./metrics.css";

function MetricCard({
  icon,
  value,
  title,
  change,
  trend,
  className,
  buttonText,
}) {
  return (
    <div className={`metric-card ${className || ""}`}>
      {icon && (
        <div className="metric-icon">
          <i className={icon}></i>
        </div>
      )}
      {value && <h4>{value}</h4>}
      {title && <p>{title}</p>}
      {change && (
        <div className={`trend ${trend}`}>
          {change} <span className="caption">نسبت به دیروز</span>
        </div>
      )}
      {buttonText && <button className="metric-btn">{buttonText}</button>}
    </div>
  );
}

export default MetricCard;
