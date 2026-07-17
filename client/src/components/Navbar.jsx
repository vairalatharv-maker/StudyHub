import { Link, useNavigate } from "react-router-dom";
import {
  FaBookOpen,
  FaUserCircle,
  FaCrown,
  FaSearch,
  FaShoppingCart,
} from "react-icons/fa";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        background: "rgba(15,23,42,.95)",
        backdropFilter: "blur(15px)",
        borderBottom: "1px solid rgba(255,255,255,.08)",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "auto",
          height: "80px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 30px",
        }}
      >
        <Link
          to="/"
          style={{
            color: "#3b82f6",
            fontSize: "30px",
            fontWeight: "800",
            textDecoration: "none",
          }}
        >
          StudyHub
        </Link>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
            background: "#111827",
            padding: "10px 18px",
            borderRadius: "12px",
            width: "420px",
          }}
        >
          <FaSearch color="#94a3b8" />

          <input
            type="text"
            placeholder="Search Notes..."
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              outline: "none",
              color: "#fff",
              fontSize: "15px",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "28px",
          }}
        >
          <Link to="/" style={link}>
            Home
          </Link>

          <Link to="/branch" style={link}>
            Branches
          </Link>

          <Link to="/premium" style={link}>
            Premium
          </Link>

          <Link to="/contact" style={link}>
            Contact
          </Link>

          <button
            onClick={() => navigate("/payment")}
            style={{
              background: "#2563eb",
              color: "#fff",
              border: "none",
              padding: "12px 18px",
              borderRadius: "10px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <FaShoppingCart />
            Buy
          </button>

          <FaBookOpen
            style={{
              color: "#fff",
              fontSize: "22px",
              cursor: "pointer",
            }}
            onClick={() => navigate("/dashboard")}
          />

          <FaCrown
            style={{
              color: "#f59e0b",
              fontSize: "22px",
              cursor: "pointer",
            }}
            onClick={() => navigate("/premium")}
          />

          <FaUserCircle
            style={{
              color: "#3b82f6",
              fontSize: "36px",
              cursor: "pointer",
            }}
            onClick={() => navigate("/profile")}
          />
        </div>
      </div>
    </nav>
  );
}

const link = {
  color: "#fff",
  textDecoration: "none",
  fontWeight: "600",
};

export default Navbar;