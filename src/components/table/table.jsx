import React from "react";

const DataTable = ({ columns, data, onView, onEdit, onDelete }) => {
  return (
    <table className="sales-table">
      <thead>
        <tr>
          {columns.map((col) => (
            <th
              key={col.accessor}
              style={{
                width: col.width || "auto",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {col.header}
              </div>
            </th>
          ))}
          <th style={{ width: "150px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              عملیات
            </div>
          </th>
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={row.id || idx}>
            {columns.map((col) => (
              <td
                key={col.accessor}
                style={{
                  width: col.width || "auto",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  {col.render ? col.render(row) : row[col.accessor]}
                </div>
              </td>
            ))}
            <td style={{ width: "150px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "24px",
                }}
              >
                <button onClick={() => onView?.(row)}>
                  <i className="bx bxs-eye-alt bx-xs"></i>
                </button>
                <button onClick={() => onEdit?.(row)}>
                  <i className="bx bxs-pencil bx-xs"></i>
                </button>
                <button onClick={() => onDelete?.(row)}>
                  <i className="bx bxs-trash bx-xs"></i>
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default DataTable;
