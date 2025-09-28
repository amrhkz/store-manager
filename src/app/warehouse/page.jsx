"use client";
import Container from "@/components/container/container";
import React, { useState } from "react";
import "./warehouse.css";
import MetricCard from "@/components/metrics/metrics-card";
import MetricsGrid from "@/components/metrics/metrics-grid";
import { Tab, TabItem, TabMenu, TabPanel } from "@/components/tab/tab";
import SectionHeader from "@/components/section-header/section-header";
import Chip from "@/components/chip/chip";
import DataTable from "@/components/table/table";

function Warehouse() {
  const [searchTerm, setSearchTerm] = useState("");
  const warehouseStats = [
    {
      value: "۲۴",
      title: "مکان‌های فعال",
      icon: "bxr bx-location-pin bx-md",
      className: "gradient-purple",
    },
    {
      value: "۱۵",
      title: "وظایف فعال",
      icon: "bxr bx-list-ul-square bx-md",
      className: "gradient-green",
    },
    {
      value: "۸۹٪",
      title: "کارایی انبار",
      icon: "bxr bx-chart-line bx-md",
      className: "gradient-yellow",
    },
    {
      value: "۱۲",
      title: "وظایف در انتظار",
      icon: "bxr bx-box bx-md",
      className: "gradient-pink",
    },
  ];

  const locations = [
    {
      id: 1,
      name: "انبار A - قفسه 1",
      zone: "انبار A",
      type: "قفسه",
      capacity: 100,
      occupied: 75,
      status: "active",
    },
    {
      id: 2,
      name: "انبار A - قفسه 2",
      zone: "انبار A",
      type: "قفسه",
      capacity: 100,
      occupied: 45,
      status: "active",
    },
    {
      id: 3,
      name: "انبار B - قفسه 1",
      zone: "انبار B",
      type: "قفسه",
      capacity: 150,
      occupied: 120,
      status: "active",
    },
  ];

  const pickingTasks = [
    {
      id: 1,
      order: "ORD-001",
      product: "سوتین پشتیبان Shadi",
      quantity: 5,
      location: "انبار A - قفسه 1",
      priority: "high",
      status: "pending",
    },
    {
      id: 2,
      order: "ORD-002",
      product: "سوتین ورزشی Nike",
      quantity: 3,
      location: "انبار A - قفسه 2",
      priority: "medium",
      status: "in-progress",
    },
  ];
  const locationColumns = [
    { header: "نام مکان", accessor: "name", width: "180px" },

    {
      header: "منطقه",
      accessor: "zone",
      width: "120px",
      render: (row) => <Chip status={row.zone} />,
    },

    { header: "نوع", accessor: "type", width: "120px" },
    { header: "ظرفیت", accessor: "capacity", width: "100px" },
    { header: "اشغال شده", accessor: "occupied", width: "100px" },

    {
      header: "وضعیت",
      accessor: "status",
      width: "100px",
      render: (row) => <Chip status={row.status} />,
    },
  ];
  const pickingTaskColumns = [
    { header: "وظیفه", accessor: "order", width: "150px" },
    { header: "محصول", accessor: "product", width: "200px" },
    { header: "مقدار", accessor: "quantity", width: "100px" },
    { header: "مکان", accessor: "location", width: "150px" },
    {
      header: "اولویت",
      accessor: "priority",
      width: "120px",
      render: (row) => <Chip status={row.priority} />,
    },
    {
      header: "وضعیت",
      accessor: "status",
      width: "120px",
      render: (row) => <Chip status={row.status} />,
    },
  ];
  return (
    <Container>
      <SectionHeader
        title="عملیات انبار پیشرفته"
        desc="مدیریت نقشه انبار، مکان‌ها و عملیات برداشت"
      />
      <MetricsGrid>
        {warehouseStats.map((item, i) => (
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
          <TabItem index={0} icon="bx-map">
            نقشه انبار
          </TabItem>
          <TabItem index={1} icon="bx-pin">
            مکان ها
          </TabItem>
          <TabItem index={2} icon="bx-box">
            وظایف برداشت
          </TabItem>
        </TabMenu>
        <TabPanel index={0}>
          <div className="map-placeholder">🗺️</div>
          <h5>نقشه انبار</h5>
          <p>نقشه تعاملی انبار برای مدیریت مکان‌ها و مسیرهای بهینه</p>
          <button className="btn">ایجاد نقشه جدید</button>
        </TabPanel>
        <TabPanel index={1}>
          <div className="tab-header">
            <h5>مدیریت مکان‌ها و بِن‌ها</h5>
            <button className="btn">مکان جدید</button>
          </div>
          <input
            type="text"
            className="search-input"
            placeholder="جستجو در مکان‌ها..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <DataTable
            columns={locationColumns}
            data={locations}
            onView={(row) => console.log("مشاهده مکان:", row)}
            onEdit={(row) => console.log("ویرایش مکان:", row)}
            onDelete={(row) => console.log("حذف مکان:", row)}
          />
        </TabPanel>
        <TabPanel index={2}>
          <div className="tab-header">
            <h5>وظایف برداشت و بسته‌بندی</h5>
            <button className="btn">وظیفه جدید</button>
          </div>
          <DataTable
            columns={pickingTaskColumns}
            data={pickingTasks}
            onView={(row) => console.log("مشاهده وظیفه:", row)}
            onEdit={(row) => console.log("ویرایش وظیفه:", row)}
          />
        </TabPanel>
      </Tab>
    </Container>
  );
}

export default Warehouse;
