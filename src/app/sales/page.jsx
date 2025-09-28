"use client";
import React, { useState } from "react";
import Container from "@/components/container/container";
import "./sales.css";
import { Tab, TabItem, TabMenu, TabPanel } from "@/components/tab/tab";
import MetricsGrid from "@/components/metrics/metrics-grid";
import MetricCard from "@/components/metrics/metrics-card";
import SectionHeader from "@/components/section-header/section-header";
import Chip from "@/components/chip/chip";
import DataTable from "@/components/table/table";

function Sales() {
  const [searchTerm, setSearchTerm] = useState("");

  const salesActions = [
    {
      title: "صندوق (POS)",
      icon: "bx bx-cart bx-md",
      buttonText: "شروع فروش",
      className: "gradient-purple",
    },
    {
      title: "سفارش جدید",
      icon: "bx bxs-plus bx-md",
      buttonText: "ایجاد سفارش",
      className: "gradient-green",
    },
    {
      title: "فاکتورها",
      icon: "bx bxs-receipt bx-md",
      buttonText: "مشاهده فاکتورها",
      className: "gradient-yellow",
    },
    {
      title: "مرجوعی",
      icon: "bx bxs-reply-big bx-md",
      buttonText: "مدیریت مرجوعی",
      className: "gradient-pink",
    },
  ];

  const orders = [
    {
      id: "#ORD-001",
      customer: "علی محمدی",
      amount: "۲,۵۰۰,۰۰۰",
      status: "completed",
      date: "۱۴۰۲/۰۶/۱۵",
    },
    {
      id: "#ORD-002",
      customer: "فاطمه احمدی",
      amount: "۱,۸۰۰,۰۰۰",
      status: "processing",
      date: "۱۴۰۲/۰۶/۱۴",
    },
    {
      id: "#ORD-003",
      customer: "محمد رضایی",
      amount: "۳,۲۰۰,۰۰۰",
      status: "cancelled",
      date: "۱۴۰۲/۰۶/۱۳",
    },
    {
      id: "#ORD-004",
      customer: "زهرا کریمی",
      amount: "۹۵۰,۰۰۰",
      status: "pending",
      date: "۱۴۰۲/۰۶/۱۲",
    },
  ];

  const columns = [
    { header: "شماره سفارش", accessor: "id" },
    { header: "مشتری", accessor: "customer" },
    {
      header: "مبلغ",
      accessor: "amount",
      render: (row) => `${row.amount} تومان`,
    },
    {
      header: "وضعیت",
      accessor: "status",
      render: (row) => <Chip status={row.status} />,
    },
    { header: "تاریخ", accessor: "date" },
  ];
  return (
    <Container>
      <SectionHeader
        title="مدیریت فروش"
        desc="مدیریت سفارشات، فاکتورها و عملیات فروش"
      />
      <MetricsGrid>
        {salesActions.map((s, i) => (
          <MetricCard
            key={i}
            icon={s.icon}
            title={s.title}
            buttonText={s.buttonText}
            className={s.className}
          />
        ))}
      </MetricsGrid>
      <Tab defaultActive={0}>
        <TabMenu>
          <TabItem index={0} icon="bx-cart">
            سفارشات
          </TabItem>
          <TabItem index={1} icon="bx-receipt">
            فاکتورها
          </TabItem>
          <TabItem index={2} icon="bx-reply-big">
            مرجوعی
          </TabItem>
          <TabItem index={3} icon="bx-truck">
            حمل و نقل
          </TabItem>
        </TabMenu>
        <TabPanel index={0}>
          <div className="panel-header">
            <h5>مدیریت سفارشات</h5>
          </div>
          <div className="flex items-center gap-6">
            <input
              type="text"
              placeholder="جستجو در سفارشات..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="sales-search"
            />
            <button className="btn min-w-fit">سفارش جدید</button>
          </div>
          {/* <table className="sales-table">
            <thead>
              <tr>
                <th>شماره سفارش</th>
                <th>مشتری</th>
                <th>مبلغ</th>
                <th>وضعیت</th>
                <th>تاریخ</th>
                <th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {orders
                .filter(
                  (o) =>
                    o.customer.includes(searchTerm) || o.id.includes(searchTerm)
                )
                .map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{order.amount} تومان</td>
                    <td>
                      <Chip status={order.status} />
                    </td>
                    <td>{order.date}</td>
                    <td className="actions">
                      <button>
                        <i className="bx  bxs-eye-alt bx-xs"></i>
                      </button>
                      <button>
                        <i className="bx  bxs-pencil bx-xs"></i>
                      </button>
                      <button>
                        <i className="bx  bxs-trash bx-xs"></i>
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table> */}
          <DataTable
            columns={columns}
            data={orders}
            onView={(row) => console.log("نمایش:", row)}
            onEdit={(row) => console.log("ویرایش:", row)}
            onDelete={(row) => console.log("حذف:", row)}
          />
        </TabPanel>
        <TabPanel index={1}>
          <h6>مدیریت فاکتورها و رسیدها</h6>
          <p>این بخش برای مدیریت فاکتورها و رسیدهای فروش طراحی شده است</p>
        </TabPanel>
        <TabPanel index={2}>
          <h6>مدیریت مرجوعی و بازپرداخت (RMA)</h6>
          <p>
            این بخش برای مدیریت مرجوعی‌ها و درخواست‌های بازپرداخت طراحی شده است
          </p>
        </TabPanel>
        <TabPanel index={3}>
          <h6>مدیریت حمل و نقل و رهگیری</h6>
          <p>این بخش برای مدیریت ارسال‌ها و رهگیری سفارشات طراحی شده است</p>
        </TabPanel>
      </Tab>
    </Container>
  );
}

export default Sales;
