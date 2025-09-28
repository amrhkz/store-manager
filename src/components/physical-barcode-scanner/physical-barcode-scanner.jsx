"use client";
import React, { useState } from "react";
import "./physical-barcode-scanner.css";

function PhysicalBarcodeScanner() {
  const products = [
    { id: 1, name: "محصول A", barcode: "123456" },
    { id: 2, name: "محصول B", barcode: "234567" },
    { id: 3, name: "محصول C", barcode: "345678" },
    { id: 4, name: "محصول D", barcode: "456789" },
    { id: 5, name: "محصول E", barcode: "567890" },
    { id: 6, name: "محصول F", barcode: "123456" },
    { id: 7, name: "محصول G", barcode: "234567" },
  ];

  const [search, setSearch] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    if (value.trim() === "") {
      setFilteredProducts([]);
      return;
    }
    const filtered = products.filter((product) =>
      product.barcode.includes(value)
    );
    setFilteredProducts(filtered);
  };

  const handleScanClick = () => {
    alert(
      filteredProducts.length > 0
        ? `محصول اسکن شد: ${filteredProducts[0].name}`
        : "هیچ محصولی با این بارکد پیدا نشد"
    );
  };

  return (
    <div className="physical-barcode-scanner">
      <div className="content">
        <h6>ورود دستی بارکد</h6>
        <div className="input-field">
          <input
            type="number"
            placeholder="بارکد را اینجا وارد کنید..."
            value={search}
            onChange={handleInputChange}
          />
          <button onClick={handleScanClick}>اسکن</button>
        </div>

        {filteredProducts.length > 0 && (
          <ul className="product-list">
            {filteredProducts.map((product) => (
              <li key={product.id}>
                {product.name} - {product.barcode}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default PhysicalBarcodeScanner;
