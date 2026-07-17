import { Link } from "react-router-dom";
import {
  FaBook,
  FaUsers,
  FaRupeeSign,
  FaFilePdf,
  FaChartLine,
  FaUpload,
} from "react-icons/fa";

function Dashboard() {
  const cards = [
    {
      title: "Total Users",
      value: "2,450",
      icon: <FaUsers />,
      color: "#2563eb",
    },
    {
      title: "Total Notes",
      value: "1,280",
      icon: <FaBook />,
      color: "#22c55e",
    },
    {
      title: "Revenue",
      value: "₹1,85,420",
      icon: <FaRupeeSign />,
      color: "#f59e0b",
    },
    {
      title: "PDF Files",
      value: "980",
      icon: <FaFilePdf />,
      color: "#ef4444",
    },
  ];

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
          fontSize: "40px",
          marginBottom: "35px",
        }}
      >
        Admin Dashboard
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
          gap: "25px",
        }}
      >
        {cards.map((card, index) => (
          <div
            key={index}
            style={{
              background: "#111827",
              padding: "30px",
              borderRadius: "18px",
              border: "1px solid rgba(255,255,255,.08)",
            }}
          >
            <div
              style={{
                width: "65px",
                height: "65px",
                borderRadius: "15px",
                background: card.color,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "26px",
              }}
            >
              {card.icon}
            </div>

            <h2
              style={{
                marginTop: "25px",
                fontSize: "36px",
              }}
            >
              {card.value}
            </h2>

            <p
              style={{
                color: "#94a3b8",
              }}
            >
              {card.title}
            </p>
          </div>
        ))}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: "25px",
          marginTop: "45px",
        }}
      >
        <Link
          to="/upload-notes"
          style={{
            background: "#2563eb",
            color: "#fff",
            padding: "25px",
            borderRadius: "18px",
            textDecoration: "none",
          }}
        >
          <FaUpload size={35} />
          <h2 style={{ marginTop: "15px" }}>
            Upload Notes
          </h2>
        </Link>

        <Link
          to="/payments"
          style={{
            background: "#16a34a",
            color: "#fff",
            padding: "25px",
            borderRadius: "18px",
            textDecoration: "none",
          }}
        >
          <FaRupeeSign size={35} />
          <h2 style={{ marginTop: "15px" }}>
            Payments
          </h2>
        </Link>

        <Link
          to="/analytics"
          style={{
            background: "#9333ea",
            color: "#fff",
            padding: "25px",
            borderRadius: "18px",
            textDecoration: "none",
          }}
        >
          <FaChartLine size={35} />
          <h2 style={{ marginTop: "15px" }}>
            Analytics
          </h2>
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;