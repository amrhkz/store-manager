"use client"
import Container from "@/components/container/container";
import React, { useState } from "react";
import "./products.css"

function Products() {
  const [searchTerm, setSearchTerm] = useState("")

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
      status: "active"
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
      status: "active"
    }
  ]

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  )
  return (
    <Container>
      <div className="container-rr">
        {/* Header */}
        <div className="header">
          <h2>مدیریت محصولات</h2>
          <p>مشاهده، ویرایش و مدیریت محصولات سیستم</p>
        </div>

        {/* Actions */}
        <div className="actions">
          <input
            type="text"
            placeholder="🔍 جستجو در محصولات..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search"
          />
          <div className="btn-group">
            <button className="btn outline">📷 اسکن بارکد</button>
            <button className="btn primary">➕ محصول جدید</button>
          </div>
        </div>

        {/* Products Table */}
        <div className="card">
          <table className="products-table">
            <thead>
              <tr>
                <th>محصول</th>
                <th>SKU & بارکد</th>
                <th>دسته‌بندی</th>
                <th>برند</th>
                <th>قیمت</th>
                <th>موجودی</th>
                <th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="product-info">
                      <div className="avatar">{product.name.charAt(0)}</div>
                      <div>
                        <strong>{product.name}</strong>
                        <div className="caption">ID: {product.id}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <strong>{product.sku}</strong>
                      <div className="caption">{product.barcode}</div>
                    </div>
                  </td>
                  <td>
                    <span className="chip">{product.category}</span>
                  </td>
                  <td>
                    <span className="chip outline">{product.brand}</span>
                  </td>
                  <td>
                    <strong>{product.price} تومان</strong>
                  </td>
                  <td>{product.stock} عدد</td>
                  <td>
                    <div className="actions-inline">
                      <button className="icon-btn view">👁</button>
                      <button className="icon-btn edit">✏</button>
                      <button className="icon-btn delete">🗑</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Container>
  );
}

export default Products;
