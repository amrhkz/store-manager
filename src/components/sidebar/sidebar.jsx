"use client";
import React from "react";
import "./sidebar.css";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

const menuGroups = [
  { header: "داشبورد", icon: "bxs-dashboard", path: "/dashboard" },
  { header: "فروش", icon: "bx-cart", path: "/sales" },
  { header: "مشتریان", icon: "bx-user", path: "/customers" },
  { header: "کاتالوگ کالا", icon: "bx-box", path: "/catalog" },
  { header: "موجودی", icon: "bx-archive", path: "/inventory" },
  { header: "انبار", icon: "bx-building", path: "/warehouse" },
  // { header: "خرید", icon: "bx-cart-download", path: "/purchasing" },
  // { header: "مالی", icon: "bx-credit-card", path: "/finance" },
  // { header: "گزارش‌ها و تحلیل", icon: "bx-bar-chart-alt", path: "/analytics" },
  // { header: "اتوماسیون و مارکتینگ", icon: "bx-bot", path: "/automation" },
  // { header: "خدمات", icon: "bx-wrench", path: "/quality" },
  { header: "مدیریت و تنظیمات", icon: "bx-cog", path: "/admin" },
  // { header: "راهنما و پشتیبانی", icon: "bx-help-circle", path: "/help" },
];

function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className="sidebar">
      <div className="header flex items-center justify-center gap-4">
        <div className="logo">
          <i className="bx bxs-star bx-sm"></i>
        </div>
        <div className="title">
          <div className="title">منوی سیستم</div>
          <div className="desc">ناوبری سریع و هوشمند</div>
        </div>
      </div>
      <div className="menu-list">
        {menuGroups.map((group, gi) => (
          <div
            key={gi}
            className={`menu-header cursor-pointer ${
              pathname === group.path ? "active" : ""
            }`}
            onClick={() => router.push(group.path)}
          >
            <div className="flex items-center gap-2">
              <i className={`bx ${group.icon} bx-sm`}></i>
              <span>{group.header}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="shortcuts">
        <div className="title">شورتکات های سریع</div>
        <div className="items">
          <Link href="/" className="icon">
            <i className="bx bx-qr bx-sm"></i>
          </Link>
          <Link
            href="#"
            className="icon"
            style={{ background: "linear-gradient(135deg,#10b981,#059669)" }}
          >
            <i className="bx bx-plus bx-sm"></i>
          </Link>
          <Link
            href="#"
            className="icon"
            style={{ background: "linear-gradient(135deg,#f59e0b,#d97706)" }}
          >
            <i className="bx bxs-bell bx-sm"></i>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
