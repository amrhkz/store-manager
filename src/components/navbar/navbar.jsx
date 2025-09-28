"use client";
import React, { useState, useEffect, useRef } from "react";
import "./navbar.css";
import ThemeDropdown from "./theme-switcher/theme-switcher";
import Link from "next/link";

function Navbar() {
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const searchRef = useRef(null);

  const products = [
    { id: 1, name: "محصول A" },
    { id: 2, name: "محصول B" },
    { id: 3, name: "محصول C" },
    { id: 4, name: "محصول D" },
    { id: 5, name: "محصول E" },
    { id: 6, name: "محصول F" },
    { id: 7, name: "محصول G" },
    { id: 8, name: "محصول H" },
    { id: 9, name: "محصول I" },
  ];

  const notifications = [
    { id: 1, text: "سفارش جدید ثبت شد", time: "2 دقیقه پیش" },
    { id: 2, text: "موجودی محصول X کم است", time: "10 دقیقه پیش" },
    { id: 3, text: "کاربر جدید ثبت‌نام کرد", time: "1 ساعت پیش" },
  ];

  // بستن نوتیفیکیشن وقتی بیرون کلیک شد
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchResults([]);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // هندل سرچ
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (value.trim() === "") {
      setSearchResults([]);
      return;
    }

    const filtered = products.filter((item) =>
      item.name.toLowerCase().includes(value.toLowerCase())
    );
    setSearchResults(filtered);
  };

  return (
    <div className="navbar">
      <Link href={"/"}>سیستم مدیریت انبار</Link>

      {/* سرچ */}
      <div className="search-field" ref={searchRef}>
        <i className="bx bx-search"></i>
        <input
          type="search"
          placeholder="جستجو در محصولات، سفارش ها، مشتریان..."
          value={searchQuery}
          onChange={handleSearch}
        />

        {searchResults.length > 0 && (
          <div className="search-dropdown">
            {searchResults.map((item) => (
              <div key={item.id} className="search-item">
                {item.name}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* کنترل‌ها */}
      <div className="controls">
        <ThemeDropdown />

        {/* نوتیفیکیشن */}
        <div className="notification-wrapper" ref={notificationRef}>
          <div
            className="icon-with-badge"
            onClick={() => setShowNotifications((prev) => !prev)}
          >
            <i className="bx bxs-bell bx-sm"></i>
            {notifications.length > 0 && (
              <span className="badge">{notifications.length}</span>
            )}
          </div>

          {showNotifications && (
            <div className="notification-dropdown">
              <div className="title">اعلان‌ها</div>
              <div className="list">
                {notifications.length > 0 ? (
                  notifications.map((n) => (
                    <div key={n.id} className="notification-item">
                      <span>{n.text}</span>
                      <small>{n.time}</small>
                    </div>
                  ))
                ) : (
                  <div className="notification-empty">اعلانی وجود ندارد</div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* <Link href={"/admin"}>
          <i className="bx bxs-cog bx-sm"></i>
        </Link> */}
        <Link href={"/profile"}>
          <i className="bx bxs-user-circle bx-sm"></i>
        </Link>
      </div>
    </div>
  );
}

export default Navbar;
