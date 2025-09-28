"use client";
import Container from "@/components/container/container";
import React, { useState } from "react";
import "./dashboard.css";
import Link from "next/link";
import MetricsGrid from "@/components/metrics/metrics-grid";
import MetricCard from "@/components/metrics/metrics-card";
import SectionHeader from "@/components/section-header/section-header";
import Chip from "@/components/chip/chip";

function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const metrics = [
    {
      title: "فروش امروز",
      value: "۱۲,۵۰۰,۰۰۰",
      change: "+۱۵٪",
      trend: "up",
      icon: "bx-chart-line",
      className: "gradient-purple",
    },
    {
      title: "سفارشات جدید",
      value: "۲۴",
      change: "+۸٪",
      trend: "up",
      icon: "bx-cart",
      className: "gradient-green",
    },
    {
      title: "موجودی کل",
      value: "۱,۲۴۵",
      change: "-۳٪",
      trend: "down",
      icon: "bx-box",
      className: "gradient-yellow",
    },
    {
      title: "مشتریان فعال",
      value: "۸۹۲",
      change: "+۱۲٪",
      trend: "up",
      icon: "bx-user-hexagon",
      className: "gradient-pink",
    },
  ];

  const [orders, setOrders] = useState([
    {
      id: "#ORD-001",
      customer: "علی محمدی",
      amount: "۲,۵۰۰,۰۰۰",
      status: "pending",
    },
    {
      id: "#ORD-002",
      customer: "فاطمه احمدی",
      amount: "۱,۸۰۰,۰۰۰",
      status: "processing",
    },
    {
      id: "#ORD-003",
      customer: "محمد رضایی",
      amount: "۳,۲۰۰,۰۰۰",
      status: "completed",
    },
    {
      id: "#ORD-004",
      customer: "زهرا کریمی",
      amount: "۹۵۰,۰۰۰",
      status: "pending",
    },
  ]);

  const lowStockItems = [
    { name: "سوتین پشتیبان Shadi", sku: "SH-COM-001", stock: 5, threshold: 10 },
    { name: "سوتین ورزشی Nike", sku: "NK-SP-002", stock: 3, threshold: 15 },
    { name: "سوتین روزانه Triumph", sku: "TR-DA-003", stock: 8, threshold: 12 },
  ];

  const [newOrder, setNewOrder] = useState({
    customer: "",
    amount: "",
    status: "pending",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newOrder.customer || !newOrder.amount) return;

    const newId = `#ORD-${String(orders.length + 1).padStart(3, "0")}`;
    setOrders([{ id: newId, ...newOrder }, ...orders]);

    setNewOrder({ customer: "", amount: "", status: "pending" });
    setIsModalOpen(false);
  };

  return (
    <Container>
      <div className="dashboard-container">
        <SectionHeader
          title="داشبورد"
          desc="نمای کلی سیستم مدیریت فروش و انبار"
        />
        <MetricsGrid>
          {metrics.map((m, i) => (
            <MetricCard
              key={i}
              icon={m.icon}
              value={m.value}
              title={m.title}
              change={m.change}
              trend={m.trend}
              className={m.className}
            />
          ))}
        </MetricsGrid>

        {/* Main Grid */}
        <div className="main-grid">
          {/* Recent Orders */}
          <div className="card">
            <div className="card-header">
              <h5>سفارشات اخیر</h5>
              <button className="btn" onClick={() => setIsModalOpen(true)}>
                سفارش جدید
              </button>
            </div>
            <div className="orders-list">
              {orders.map((o) => (
                <div key={o.id} className="order-row">
                  <div className="order-info">
                    <div className="avatar small">{o.customer.charAt(0)}</div>
                    <div>
                      <strong>{o.customer}</strong>
                      <div className="caption">{o.id}</div>
                    </div>
                  </div>
                  <div className="order-meta">
                    <strong>{o.amount} تومان</strong>
                    <Chip status={o.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="left-col">
            <div className="quick-actions">
              <h6>اقدامات سریع</h6>
              <div className="btn-list">
                <Link href={"/catalog"}>افزودن محصول</Link>
                <Link href={"/sales"}>ثبت سفارش</Link>
                <Link href={"/inventory"}>بررسی موجودی</Link>
                <Link href={"/catalog"}>مشاهده کاتالوگ</Link>
              </div>
            </div>

            <div className="low-stock">
              <h6>هشدار کمبود موجودی</h6>
              <div className="low-stock-list">
                {lowStockItems.map((item, i) => (
                  <div key={i} className="low-stock-item">
                    <div className="low-stock-header">
                      <span>{item.name}</span>
                      <span className="danger">{item.stock} عدد</span>
                    </div>
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${(item.stock / item.threshold) * 100}%`,
                        }}
                      />
                    </div>
                    <div className="caption">حداقل: {item.threshold} عدد</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="modal-backdrop" onClick={() => setIsModalOpen(false)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <h3>ایجاد سفارش جدید</h3>
              <form className="order-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>نام مشتری</label>
                  <input
                    type="text"
                    value={newOrder.customer}
                    onChange={(e) =>
                      setNewOrder({ ...newOrder, customer: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="form-group">
                  <label>مبلغ (تومان)</label>
                  <input
                    type="text"
                    value={newOrder.amount}
                    onChange={(e) =>
                      setNewOrder({ ...newOrder, amount: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="form-group">
                  <label>وضعیت</label>
                  <select
                    value={newOrder.status}
                    onChange={(e) =>
                      setNewOrder({ ...newOrder, status: e.target.value })
                    }
                  >
                    <option value="pending">در انتظار</option>
                    <option value="processing">در حال پردازش</option>
                    <option value="completed">تکمیل شده</option>
                  </select>
                </div>
                <div className="form-actions">
                  <button type="submit" className="btn">
                    ثبت سفارش
                  </button>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => setIsModalOpen(false)}
                  >
                    بستن
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Container>
  );
}

export default Dashboard;
