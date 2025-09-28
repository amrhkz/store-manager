"use client";
import React from "react";
import "./chip.css";

function Chip({ status }) {
  const getStatusText = (status) => {
    switch (status) {
      case "completed":
        return "تکمیل شده";
      case "processing":
        return "در حال پردازش";
      case "pending":
        return "در انتظار";
      case "cancelled":
        return "لغو شده";
      case "vip":
        return "VIP";
      case "active":
        return "فعال";
      case "inactive":
        return "غیرفعال";
      case "available":
        return "موجود";
      case "warning":
        return "کمبود";
      case "danger":
        return "ناموجود";
      case "high":
        return "بالا";
      case "medium":
        return "متوسط";
      case "low":
        return "پایین";
      case "admin":
        return "مدیر";
      case "sales":
        return "فروشنده";
      case "warehouse":
        return "انباردار";
      case "unknown":
        return "نامشخص";
      default:
        return "نامشخص";
    }
  };
  const chipClass = status
    ? `chip ${
        [
          "completed",
          "processing",
          "pending",
          "cancelled",
          "vip",
          "active",
          "inactive",
          "available",
          "warning",
          "danger",
          "high",
          "medium",
          "low",
          "admin",
          "sales",
          "warehouse",
        ].includes(status)
          ? status
          : "unknown"
      }`
    : "chip unknown";

  return <span className={chipClass}>{getStatusText(status)}</span>;
}

export default Chip;
