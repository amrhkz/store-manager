"use client";
import Container from "@/components/container/container";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import "./catalog.css";
import MetricCard from "@/components/metrics/metrics-card";
import MetricsGrid from "@/components/metrics/metrics-grid";
import { Tab, TabItem, TabMenu, TabPanel } from "@/components/tab/tab";
import SectionHeader from "@/components/section-header/section-header";
import Chip from "@/components/chip/chip";
import DataTable from "@/components/table/table";

function Catalog() {
  const [searchTerm, setSearchTerm] = useState("");

  const quickActions = [
    {
      title: "اسکن بارکد",
      icon: "bxr bx-scan bx-md",
      buttonText: "شروع اسکن",
      className: "gradient-purple",
    },
    {
      title: "محصول جدید",
      icon: "bx bxs-plus bx-md",
      buttonText: "افزودن محصول",
      className: "gradient-green",
    },
    {
      title: "وارد کردن",
      icon: "bxr bxs-arrow-up-stroke-square bx-md",
      buttonText: "آپلود فایل",
      className: "gradient-yellow",
    },
    {
      title: "چاپ لیبل",
      icon: "bxr bx-printer bx-md",
      buttonText: "چاپ بارکد",
      className: "gradient-pink",
    },
  ];

  const products = [
    {
      id: 1,
      name: "سوتین پشتیبان Shadi مدل Comfort Plus",
      sku: "SH-COM-001",
      barcode: "6261346904313",
      category: "سوتین",
      brand: "Shadi",
      price: "۲,۵۰۰,۰۰۰",
      stock: 45,
      status: "active",
    },
    {
      id: 2,
      name: "سوتین ورزشی Nike Pro",
      sku: "NK-SP-002",
      barcode: "1234567890123",
      category: "سوتین ورزشی",
      brand: "Nike",
      price: "۳,۲۰۰,۰۰۰",
      stock: 28,
      status: "active",
    },
    {
      id: 3,
      name: "سوتین روزانه Triumph",
      sku: "TR-DA-003",
      barcode: "9876543210987",
      category: "سوتین روزانه",
      brand: "Triumph",
      price: "۱,۸۰۰,۰۰۰",
      stock: 67,
      status: "active",
    },
  ];

  const categories = [
    { id: 1, name: "سوتین", count: 156, status: "active" },
    { id: 2, name: "سوتین ورزشی", count: 89, status: "active" },
    { id: 3, name: "سوتین روزانه", count: 234, status: "active" },
    { id: 4, name: "سوتین شب", count: 67, status: "active" },
  ];

  const brands = [
    { id: 1, name: "Shadi", count: 45, status: "active" },
    { id: 2, name: "Nike", count: 23, status: "active" },
    { id: 3, name: "Triumph", count: 67, status: "active" },
    { id: 4, name: "Victoria Secret", count: 34, status: "active" },
  ];

  const productColumns = [
    { header: "محصول", accessor: "name", width: "200px" },

    {
      header: "SKU & بارکد",
      accessor: "skuBarcode",
      width: "150px",
      render: (row) => (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <span>{row.sku}</span>
          <small>{row.barcode}</small>
        </div>
      ),
    },

    {
      header: "دسته‌بندی",
      accessor: "category",
      width: "120px",
      render: (row) => <span className="chip">{row.category}</span>,
    },

    {
      header: "برند",
      accessor: "brand",
      width: "120px",
      render: (row) => <span className="chip outlined">{row.brand}</span>,
    },

    {
      header: "قیمت",
      accessor: "price",
      width: "150px",
      render: (row) => `${row.price} تومان`,
    },

    { header: "موجودی", accessor: "stock", width: "80px" },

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
        title="کاتالوگ محصولات"
        desc="مدیریت محصولات، دسته‌بندی‌ها، برندها و ویژگی‌ها"
      />
      <MetricsGrid>
        {quickActions.map((q, i) => (
          <MetricCard
            key={i}
            icon={q.icon}
            title={q.title}
            buttonText={q.buttonText}
            className={q.className}
          />
        ))}
      </MetricsGrid>
      <Tab>
        <TabMenu defaultActive={0}>
          <TabItem index={0} icon="bx-box">
            محصولات
          </TabItem>
          <TabItem index={1} icon="bx-folder">
            دسته‌بندی‌ها
          </TabItem>
          <TabItem index={2} icon="bx-bookmark">
            برند‌ها
          </TabItem>
          <TabItem index={3} icon="bx-cog">
            ویژگی‌ها
          </TabItem>
        </TabMenu>
        <TabPanel index={0}>
          <div className="tab-header">
            <h5>مدیریت محصولات</h5>
            <button className="btn">محصول جدید</button>
          </div>
          <input
            type="text"
            placeholder="جستجو در محصولات..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <DataTable
            columns={productColumns}
            data={products}
            onView={(row) => console.log("مشاهده محصول:", row)}
            onEdit={(row) => console.log("ویرایش محصول:", row)}
            onDelete={(row) => console.log("حذف محصول:", row)}
          />
        </TabPanel>
        <TabPanel index={1}>
          <div className="tab-header">
            <h5>مدیریت دسته‌بندی‌ها</h5>
            <button className="btn">دسته‌بندی جدید</button>
          </div>
          <div className="grid-3">
            {categories.map((c) => (
              <div key={c.id} className="card">
                <h6>{c.name}</h6>
                <p>{c.count} محصول</p>
                <div className="actions">
                  <button>
                    <i className="bx  bxs-pencil bx-xs"></i>
                  </button>
                  <button>
                    <i className="bx  bxs-trash bx-xs"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </TabPanel>
        <TabPanel index={2}>
          <div className="tab-header">
            <h5>مدیریت برندها</h5>
            <button className="btn">برند جدید</button>
          </div>
          <div className="grid-3">
            {brands.map((b) => (
              <div key={b.id} className="card">
                <h6>{b.name}</h6>
                <p>{b.count} محصول</p>
                <div className="actions">
                  <button>
                    <i className="bx  bxs-pencil bx-xs"></i>
                  </button>
                  <button>
                    <i className="bx  bxs-trash bx-xs"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </TabPanel>
        <TabPanel index={3}>
          <h6>مدیریت ویژگی‌ها و مشخصات محصولات</h6>
          <p>
            این بخش برای تعریف ویژگی‌های محصولات مانند رنگ، سایز، جنس و غیره
            طراحی شده است
          </p>
        </TabPanel>
      </Tab>
    </Container>
  );
}

export default Catalog;
