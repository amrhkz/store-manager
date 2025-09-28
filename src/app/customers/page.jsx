"use client";
import Container from "@/components/container/container";
import React, { useState } from "react";
import "./customers.css";
import MetricCard from "@/components/metrics/metrics-card";
import MetricsGrid from "@/components/metrics/metrics-grid";
import { Tab, TabItem, TabMenu, TabPanel } from "@/components/tab/tab";
import SectionHeader from "@/components/section-header/section-header";
import Chip from "@/components/chip/chip";
import DataTable from "@/components/table/table";

function Customers() {
  const [searchTerm, setSearchTerm] = useState("");

  const stats = [
    {
      value: "۸۹۲",
      title: "کل مشتریان",
      icon: "bxr bx-user-hexagon bx-md",
      className: "gradient-purple",
    },
    {
      value: "۲,۴۵۰",
      title: "امتیاز کل",
      icon: "bxr bx-trophy bx-md",
      className: "gradient-green",
    },
    {
      value: "۱۵۶",
      title: "کارت هدیه فعال",
      icon: "bxr bx-gift bx-md",
      className: "gradient-yellow",
    },
    {
      value: "۴.۸",
      title: "رضایت مشتریان",
      icon: "bxr bxs-star bx-md",
      className: "gradient-pink",
    },
  ];

  const customers = [
    {
      id: 1,
      name: "علی محمدی",
      email: "ali@example.com",
      phone: "۰۹۱۲۳۴۵۶۷۸۹",
      loyaltyPoints: 1250,
      totalOrders: 15,
      totalSpent: "۱۲,۵۰۰,۰۰۰",
      status: "active",
      lastOrder: "۱۴۰۲/۰۶/۱۵",
    },
    {
      id: 2,
      name: "فاطمه احمدی",
      email: "fateme@example.com",
      phone: "۰۹۱۲۳۴۵۶۷۸۸",
      loyaltyPoints: 890,
      totalOrders: 8,
      totalSpent: "۸,۲۰۰,۰۰۰",
      status: "inactive",
      lastOrder: "۱۴۰۲/۰۶/۱۴",
    },
    {
      id: 3,
      name: "محمد رضایی",
      email: "mohammad@example.com",
      phone: "۰۹۱۲۳۴۵۶۷۷۷",
      loyaltyPoints: 2100,
      totalOrders: 22,
      totalSpent: "۲۵,۸۰۰,۰۰۰",
      status: "vip",
      lastOrder: "۱۴۰۲/۰۶/۱۳",
    },
  ];
  const customerColumns = [
    {
      header: "مشتری",
      accessor: "customer",
      width: "150px",
      render: (row) => (
        <div className="customer-info">
          <div className="avatar small">{row.name.charAt(0)}</div>
          <div>
            <strong>{row.name}</strong>
            <div className="caption">ID: {row.id}</div>
          </div>
        </div>
      ),
    },
    {
      header: "اطلاعات تماس",
      accessor: "contact",
      width: "250px",
      render: (row) => (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <span>{row.email}</span>
          <span>{row.phone}</span>
        </div>
      ),
    },
    { header: "امتیاز وفاداری", accessor: "loyaltyPoints", width: "120px" },
    {
      header: "آمار خرید",
      accessor: "orderDetail",
      width: "250px",
      render: (row) => (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <span>{row.totalOrders} سفارش</span>
          <strong>{row.totalSpent} تومان</strong>
          <div className="caption">آخرین :{row.lastOrder}</div>
        </div>
      ),
    },
    {
      header: "وضعیت",
      accessor: "status",
      width: "100px",
      render: (row) => <Chip status={row.status} />,
    },
  ];
  return (
    <Container>
      <SectionHeader
        title="مدیریت مشتریان"
        desc="مدیریت پروفایل مشتریان، تاریخچه خرید و سیستم وفاداری"
      />
      <MetricsGrid>
        {stats.map((s, i) => (
          <MetricCard
            key={i}
            icon={s.icon}
            value={s.value}
            title={s.title}
            className={s.className}
          />
        ))}
      </MetricsGrid>
      <Tab>
        <TabMenu defaultActive={0}>
          <TabItem index={0} icon="bx-user-circle">
            مشتریان
          </TabItem>
          <TabItem index={1} icon="bx-trophy">
            وفاداری
          </TabItem>
          <TabItem index={2} icon="bx-gift">
            کارت هدیه
          </TabItem>
        </TabMenu>
        <TabPanel index={0}>
          <div className="tab-header">
            <h5>لیست مشتریان</h5>
            <button className="btn">مشتری جدید</button>
          </div>

          <input
            type="text"
            className="search-input"
            placeholder="جستجو در مشتریان..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <DataTable
            columns={customerColumns}
            data={customers}
            onView={(row) => console.log("مشاهده مشتری:", row)}
            onEdit={(row) => console.log("ویرایش مشتری:", row)}
            onDelete={(row) => console.log("حذف مشتری:", row)}
          />
        </TabPanel>
        <TabPanel index={1}>
          <h6>سیستم مدیریت وفاداری و امتیاز</h6>
          <p>این بخش برای مدیریت امتیازات وفاداری و پاداش‌ها طراحی شده است</p>
        </TabPanel>
        <TabPanel index={2}>
          <h6>مدیریت کارت‌های هدیه</h6>
          <p>این بخش برای مدیریت کارت‌های هدیه و کوپن‌ها طراحی شده است</p>
        </TabPanel>
      </Tab>
    </Container>
  );
}

export default Customers;
