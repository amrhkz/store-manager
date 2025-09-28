"use client";
import React, { useState } from "react";
import Container from "@/components/container/container";
import "./inventory.css";
import MetricCard from "@/components/metrics/metrics-card";
import MetricsGrid from "@/components/metrics/metrics-grid";
import { Tab, TabItem, TabMenu, TabPanel } from "@/components/tab/tab";
import SectionHeader from "@/components/section-header/section-header";
import Chip from "@/components/chip/chip";
import DataTable from "@/components/table/table";

function Inventory() {
  const inventoryStats = [
    {
      value: "۲,۴۵۶",
      title: "کالای موجود",
      icon: "bxr bx-box bx-md",
      className: "gradient-purple",
    },
    {
      value: "۸۹٪",
      title: "سطح موجودی",
      icon: "bxr bx-chart-line bx-md",
      className: "gradient-green",
    },
    {
      value: "۱۲٪",
      title: "کمبود موجودی",
      icon: "bxr bx-chart-line bx-md",
      className: "gradient-yellow",
    },
    {
      value: "۵۶",
      title: "دسته‌بندی‌ها",
      icon: "bxr bx-cog bx-md",
      className: "gradient-pink",
    },
  ];
  const products = [
    {
      name: "گوشی سامسونگ A52",
      category: "موبایل",
      stock: 25,
      status: "available",
      updatedAt: "۱۴۰۲/۰۶/۱۵ ۱۰:۳۰",
    },
    {
      name: "لپ‌تاپ Dell XPS 15",
      category: "لپ‌تاپ",
      stock: 5,
      status: "warning",
      updatedAt: "۱۴۰۲/۰۶/۱۴ ۱۵:۴۵",
    },
    {
      name: "مانیتور LG UltraWide",
      category: "مانیتور",
      stock: 0,
      status: "danger",
      updatedAt: "۱۴۰۲/۰۶/۱۳ ۰۹:۱۵",
    },
  ];
  const inventoryColumns = [
    { header: "کالا", accessor: "name", width: "200px" },

    {
      header: "دسته",
      accessor: "category",
      width: "150px",
      render: (row) => <span className="chip outlined">{row.category}</span>,
    },

    { header: "موجودی", accessor: "stock", width: "100px" },

    {
      header: "وضعیت",
      accessor: "status",
      width: "100px",
      render: (row) => <Chip status={row.status} />,
    },

    { header: "آخرین بروزرسانی", accessor: "updatedAt", width: "150px" },
  ];
  return (
    <Container>
      <SectionHeader
        title="مدیریت انبار و کالاها"
        desc="مدیریت کالاها، موجودی و گزارش‌های انبار"
      />
      <MetricsGrid>
        {inventoryStats.map((item, i) => (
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
          <TabItem index={0} icon="bx-box">
            کالا ها
          </TabItem>
          <TabItem index={1} icon="bx-line-chart">
            گزارشات
          </TabItem>
          <TabItem index={2} icon="bx-cog">
            تنظیمات
          </TabItem>
        </TabMenu>
        <TabPanel index={0}>
          <div className="inventory-panel-header">
            <h5>لیست کالاها</h5>
            <button className="inventory-btn">کالای جدید</button>
          </div>
          <input
            type="text"
            placeholder="جستجو در کالاها..."
            className="inventory-search"
          />
          <DataTable
            columns={inventoryColumns}
            data={products}
            onView={(row) => console.log("مشاهده:", row)}
            onEdit={(row) => console.log("ویرایش:", row)}
            onDelete={(row) => console.log("حذف:", row)}
          />
        </TabPanel>
        <TabPanel index={1}>
          <h6 className="tab-section">گزارش‌های انبار</h6>
          <div className="inventory-alert warning">
            ⚠️ سیستم گزارش‌دهی در حال توسعه است
          </div>
        </TabPanel>
        <TabPanel index={2}>
          <h6 className="tab-section">تنظیمات انبار</h6>
          <div className="form-switch">
            <input type="checkbox" defaultChecked /> پیگیری موجودی
          </div>
          <div className="form-switch">
            <input type="checkbox" defaultChecked /> هشدار کمبود موجودی
          </div>
          <div className="form-switch">
            <input type="checkbox" /> حالت نگهداری
          </div>
          <div className="form-switch">
            <input type="checkbox" defaultChecked /> گزارش خودکار روزانه
          </div>
        </TabPanel>
      </Tab>
    </Container>
  );
}

export default Inventory;
