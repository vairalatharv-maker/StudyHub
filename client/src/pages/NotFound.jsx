import { Link } from "react-router-dom";
import { FaHome, FaExclamationTriangle } from "react-icons/fa";

function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#020617,#0f172a,#1e3a8a)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "#fff",
        padding: "30px",
      }}
    >
      <div
        style={{
          textAlign: "center",
          maxWidth: "700px",
        }}
      >
        <FaExclamationTriangle
          style={{
            fontSize: "90px",
            color: "#f59e0b",
            marginBottom: "30px",
          }}
        />

        <h1
          style={{
            fontSize: "120px",
            margin: 0,
            color: "#3b82f6",
            fontWeight: "800",
          }}
        >
          404
        </h1>

        <h2
          style={{
            marginTop: "15px",
            fontSize: "36px",
          }}
        >
          Page Not Found
        </h2>

        <p
          style={{
            marginTop: "20px",
            color: "#94a3b8",
            lineHeight: "32px",
            fontSize: "18px",
          }}
        >
          The page you are looking for doesn't exist or has been moved.
        </p>

        <Link
          to="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
            marginTop: "40px",
            background: "#2563eb",
            color: "#fff",
            padding: "16px 35px",
            borderRadius: "12px",
            fontWeight: "700",
            fontSize: "17px",
          }}
        >
          <FaHome />
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;