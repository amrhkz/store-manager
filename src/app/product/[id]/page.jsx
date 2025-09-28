"use client"
import Container from "@/components/container/container";
import React, { useEffect, useState } from "react";
import "./product.css"

function Product() {
  const [tab, setTab] = useState(0);
  const [expanded, setExpanded] = useState(null);

  // فرم
  const [product, setProduct] = useState({
    name: "",
    description: "",
    materials: "",
    care: "",
    category: "",
    status: "active",
    variants: [],
  });

  const [variantForm, setVariantForm] = useState({
    color: "",
    size: "",
    stock: 0,
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    // اینجا می‌تونی داده اولیه بگیری
  }, []);

  const handleChange = (field, value) => {
    setProduct({ ...product, [field]: value });
  };

  const toggleAccordion = (panel) => {
    setExpanded(expanded === panel ? null : panel);
  };

  const addVariant = () => {
    if (variantForm.color && variantForm.size) {
      setProduct({ ...product, variants: [...product.variants, variantForm] });
      setVariantForm({ color: "", size: "", stock: 0 });
    }
  };

  const removeVariant = (index) => {
    setProduct({
      ...product,
      variants: product.variants.filter((_, i) => i !== index),
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("✅ محصول با موفقیت ذخیره شد!");
    setTimeout(() => setMessage(""), 3000);
  };
  return (
    <Container>
      <div className="container-rrr">
        {/* Header */}
        <div className="header">
          <button className="back-btn">⬅ بازگشت</button>
          <h2>مدیریت محصول</h2>
        </div>

        {message && <div className="alert success">{message}</div>}

        {/* Tabs */}
        <div className="tabs">
          <button
            className={tab === 0 ? "active" : ""}
            onClick={() => setTab(0)}
          >
            اطلاعات اصلی
          </button>
          <button
            className={tab === 1 ? "active" : ""}
            onClick={() => setTab(1)}
          >
            مواد و مراقبت
          </button>
          <button
            className={tab === 2 ? "active" : ""}
            onClick={() => setTab(2)}
          >
            واریانت‌ها
          </button>
        </div>

        {/* Tab Content */}
        <form onSubmit={handleSubmit}>
          {tab === 0 && (
            <div className="card">
              <h3>اطلاعات اصلی محصول</h3>
              <label>نام محصول</label>
              <input
                value={product.name}
                onChange={(e) => handleChange("name", e.target.value)}
                required
              />
              <label>توضیحات</label>
              <textarea
                value={product.description}
                onChange={(e) => handleChange("description", e.target.value)}
              />
              <label>دسته‌بندی</label>
              <select
                value={product.category}
                onChange={(e) => handleChange("category", e.target.value)}
              >
                <option value="">انتخاب دسته‌بندی</option>
                <option value="clothing">پوشاک</option>
                <option value="shoes">کفش</option>
                <option value="accessories">اکسسوری</option>
              </select>
              <label>وضعیت</label>
              <select
                value={product.status}
                onChange={(e) => handleChange("status", e.target.value)}
              >
                <option value="active">فعال</option>
                <option value="inactive">غیرفعال</option>
              </select>
            </div>
          )}

          {tab === 1 && (
            <div className="card">
              <h3>مواد و مراقبت</h3>
              <div className="accordion">
                <div
                  className="accordion-header"
                  onClick={() => toggleAccordion("materials")}
                >
                  مواد سازنده {expanded === "materials" ? "⬆" : "⬇"}
                </div>
                {expanded === "materials" && (
                  <textarea
                    value={product.materials}
                    onChange={(e) => handleChange("materials", e.target.value)}
                  />
                )}

                <div
                  className="accordion-header"
                  onClick={() => toggleAccordion("care")}
                >
                  نحوه مراقبت {expanded === "care" ? "⬆" : "⬇"}
                </div>
                {expanded === "care" && (
                  <textarea
                    value={product.care}
                    onChange={(e) => handleChange("care", e.target.value)}
                  />
                )}
              </div>
            </div>
          )}

          {tab === 2 && (
            <div className="card">
              <h3>مدیریت واریانت‌ها</h3>
              <div className="variant-form">
                <input
                  placeholder="رنگ"
                  value={variantForm.color}
                  onChange={(e) =>
                    setVariantForm({ ...variantForm, color: e.target.value })
                  }
                />
                <input
                  placeholder="سایز"
                  value={variantForm.size}
                  onChange={(e) =>
                    setVariantForm({ ...variantForm, size: e.target.value })
                  }
                />
                <input
                  type="number"
                  placeholder="موجودی"
                  value={variantForm.stock}
                  onChange={(e) =>
                    setVariantForm({ ...variantForm, stock: e.target.value })
                  }
                />
                <button type="button" onClick={addVariant}>
                  ➕ افزودن
                </button>
              </div>

              <table className="variants-table">
                <thead>
                  <tr>
                    <th>رنگ</th>
                    <th>سایز</th>
                    <th>موجودی</th>
                    <th>عملیات</th>
                  </tr>
                </thead>
                <tbody>
                  {product.variants.map((v, i) => (
                    <tr key={i}>
                      <td>{v.color}</td>
                      <td>{v.size}</td>
                      <td>{v.stock}</td>
                      <td>
                        <button
                          type="button"
                          className="delete-btn"
                          onClick={() => removeVariant(i)}
                        >
                          ❌ حذف
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="actions">
            <button type="submit" className="save-btn">
              💾 ذخیره محصول
            </button>
          </div>
        </form>
      </div>
    </Container>
  );
}

export default Product;
