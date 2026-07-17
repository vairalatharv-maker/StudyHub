import { useState } from "react";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaRupeeSign,
  FaSearch,
} from "react-icons/fa";

function Payments() {
  const [payments] = useState([
    {
      id: "PAY1001",
      student: "Atharv Vairal",
      note: "Machine Learning Notes",
      amount: 299,
      status: "Success",
      date: "11 Jul 2026",
    },
    {
      id: "PAY1002",
      student: "Rahul Patil",
      note: "DBMS Notes",
      amount: 199,
      status: "Pending",
      date: "10 Jul 2026",
    },
    {
      id: "PAY1003",
      student: "Sneha Shinde",
      note: "WAD Notes",
      amount: 249,
      status: "Success",
      date: "09 Jul 2026",
    },
    {
      id: "PAY1004",
      student: "Omkar Patil",
      note: "CN Notes",
      amount: 149,
      status: "Failed",
      date: "08 Jul 2026",
    },
  ]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "#fff",
        padding: "40px",
      }}
    >
      <h1
        style={{
          marginBottom: "30px",
        }}
      >
        Payment History
      </h1>

      <div
        style={{
          background: "#111827",
          padding: "18px",
          borderRadius: "15px",
          marginBottom: "25px",
          display: "flex",
          alignItems: "center",
          gap: "15px",
        }}
      >
        <FaSearch color="#3b82f6" />

        <input
          placeholder="Search Payment..."
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            outline: "none",
            color: "#fff",
            fontSize: "16px",
          }}
        />
      </div>

      <div
        style={{
          background: "#111827",
          borderRadius: "15px",
          overflow: "hidden",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr
              style={{
                background: "#1e293b",
              }}
            >
              <th style={th}>Payment ID</th>
              <th style={th}>Student</th>
              <th style={th}>Note</th>
              <th style={th}>Amount</th>
              <th style={th}>Status</th>
              <th style={th}>Date</th>
            </tr>
          </thead>

          <tbody>
            {payments.map((payment) => (
              <tr
                key={payment.id}
                style={{
                  borderBottom:
                    "1px solid rgba(255,255,255,.08)",
                }}
              >
                <td style={td}>{payment.id}</td>

                <td style={td}>{payment.student}</td>

                <td style={td}>{payment.note}</td>

                <td style={td}>
                  <FaRupeeSign />
                  {payment.amount}
                </td>

                <td style={td}>
                  {payment.status === "Success" && (
                    <span style={{ color: "#22c55e" }}>
                      <FaCheckCircle /> Success
                    </span>
                  )}

                  {payment.status === "Pending" && (
                    <span style={{ color: "#f59e0b" }}>
                      Pending
                    </span>
                  )}

                  {payment.status === "Failed" && (
                    <span style={{ color: "#ef4444" }}>
                      <FaTimesCircle /> Failed
                    </span>
                  )}
                </td>

                <td style={td}>{payment.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const th = {
  padding: "18px",
  textAlign: "left",
};

const td = {
  padding: "18px",
};

export default Payments;