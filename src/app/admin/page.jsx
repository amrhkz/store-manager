"use client";
import React, { useState } from "react";
import Container from "@/components/container/container";
import "./admin.css";
import MetricCard from "@/components/metrics/metrics-card";
import MetricsGrid from "@/components/metrics/metrics-grid";
import { Tab, TabItem, TabMenu, TabPanel } from "@/components/tab/tab";
import SectionHeader from "@/components/section-header/section-header";
import Chip from "@/components/chip/chip";
import DataTable from "@/components/table/table";
import Switch from "@/components/switch/switch";

export default function Admin() {
  const userStats = [
    {
      value: "۱۲",
      title: "کاربران فعال",
      icon: "bxr bx-user-hexagon bx-md",
      className: "gradient-purple",
    },
    {
      value: "۵",
      title: "نقش‌های تعریف شده",
      icon: "bxr bx-lock bx-md",
      className: "gradient-green",
    },
    {
      value: "۲,۴۵۶",
      title: "لاگ‌های امروز",
      icon: "bxr bx-receipt bx-md",
      className: "gradient-yellow",
    },
    {
      value: "۸",
      title: "تنظیمات فعال",
      icon: "bxr bx-cog bx-md",
      className: "gradient-pink",
    },
  ];
  const users = [
    {
      name: "مدیر سیستم",
      role: "admin",
      status: "active",
      lastLogin: "۱۴۰۲/۰۶/۱۵ ۱۰:۳۰",
      accesses: ["full_access"],
    },
    {
      name: "کاربر فروش",
      role: "sales",
      status: "active",
      lastLogin: "۱۴۰۲/۰۶/۱۴ ۱۵:۴۵",
      accesses: ["sales", "inventory"],
    },
    {
      name: "کاربر انبار",
      role: "warehouse",
      status: "active",
      lastLogin: "۱۴۰۲/۰۶/۱۳ ۰۹:۱۵",
      accesses: ["inventory", "warehouse"],
    },
  ];
  const auditLogs = [
    {
      user: "مدیر سیستم",
      action: "ایجاد کاربر جدید",
      target: "کاربر فروش",
      time: "۱۴۰۲/۰۶/۱۵ ۱۱:۲۰",
      ip: "۱۹۲.۱۶۸.۱.۱۰۰",
    },
    {
      user: "کاربر فروش",
      action: "ویرایش محصول",
      target: "سوتین پشتیبان Shadi",
      time: "۱۴۰۲/۰۶/۱۵ ۱۰:۱۵",
      ip: "۱۹۲.۱۶۸.۱.۱۰۱",
    },
  ];
  const userColumns = [
    { header: "کاربر", accessor: "name", width: "180px" },

    {
      header: "نقش",
      accessor: "role",
      width: "120px",
      render: (row) => <Chip status={row.role} />,
    },

    {
      header: "وضعیت",
      accessor: "status",
      width: "120px",
      render: (row) => <Chip status={row.status} />,
    },

    { header: "آخرین ورود", accessor: "lastLogin", width: "150px" },

    {
      header: "دسترسی‌ها",
      accessor: "accesses",
      width: "200px",
      render: (row) => (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "4px",
            justifyContent: "center",
          }}
        >
          {row.accesses.map((acc, idx) => (
            <Chip key={idx} status={acc} />
          ))}
        </div>
      ),
    },
  ];
  const auditLogColumns = [
    { header: "کاربر", accessor: "user", width: "150px" },
    { header: "عملیات", accessor: "action", width: "150px" },
    { header: "هدف", accessor: "target", width: "200px" },
    { header: "زمان", accessor: "time", width: "150px" },
    {
      header: "IP",
      accessor: "ip",
      width: "130px",
      render: (row) => <span>{row.ip}</span>,
    },
  ];
  return (
    <Container>
      <SectionHeader
        title="مدیریت و امنیت"
        desc="مدیریت کاربران، نقش‌ها، دسترسی‌ها و تنظیمات سیستم"
      />
      <MetricsGrid>
        {userStats.map((item, i) => (
          <MetricCard
            key={i}
            icon={item.icon}
            value={item.value}
            title={item.title}
            className={item.className}
          />
        ))}
      </MetricsGrid>
      <Tab>
        <TabMenu defaultActive={0}>
          <TabItem index={0} icon="bx-user-circle">
            کاربران و نقش‌ها
          </TabItem>
          <TabItem index={1} icon="bx-receipt">
            لاگ ممیزی
          </TabItem>
          <TabItem index={2} icon="bx-cog">
            تنظیمات سیستم
          </TabItem>
        </TabMenu>
        <TabPanel index={0}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "16px",
            }}
          >
            <h5>مدیریت کاربران و نقش‌ها</h5>
            <button className="btn">کاربر جدید</button>
          </div>
          <input
            type="text"
            placeholder="جستجو در کاربران..."
            className="search-input"
          />
          <DataTable
            columns={userColumns}
            data={users}
            onView={(row) => console.log("مشاهده کاربر:", row)}
            onEdit={(row) => console.log("ویرایش کاربر:", row)}
            onDelete={(row) => console.log("حذف کاربر:", row)}
          />
        </TabPanel>
        <TabPanel index={1}>
          <h6 className="tab-section">لاگ ممیزی و فعالیت‌ها</h6>
          <DataTable columns={auditLogColumns} data={auditLogs} />
        </TabPanel>
        <TabPanel index={2}>
          <h6 className="tab-section">تنظیمات سیستم</h6>
          <div className="grid-2">
            <div className="tab-card flex flex-col gap-4">
              <h6 className="tab-section">تنظیمات امنیتی</h6>
              <Switch label="احراز هویت دو مرحله‌ای" defaultChecked={true} />
              <Switch label="لاگ تمام فعالیت‌ها" defaultChecked={true} />
              <Switch label="محدودیت IP" defaultChecked={false} />
              <Switch label="رمز عبور قوی" defaultChecked={true} />
            </div>
            <div className="tab-card flex flex-col gap-4">
              <h6 className="tab-section">تنظیمات سیستم</h6>
              <Switch
                label="پشتیبان‌گیری خودکار"
                defaultChecked={true}
                onChange={(val) => console.log("Switch state:", val)}
              />
              <Switch
                label="اعلان‌های سیستم"
                defaultChecked={true}
                onChange={(val) => console.log("Switch state:", val)}
              />
              <Switch
                label="حالت نگهداری"
                defaultChecked={false}
                onChange={(val) => console.log("Switch state:", val)}
              />
              <Switch
                label="به‌روزرسانی خودکار"
                defaultChecked={true}
                onChange={(val) => console.log("Switch state:", val)}
              />
            </div>
          </div>
        </TabPanel>
      </Tab>
    </Container>
  );
}
