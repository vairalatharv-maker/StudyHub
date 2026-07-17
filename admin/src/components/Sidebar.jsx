import { Link, useLocation } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUpload,
  FaUsers,
  FaBook,
  FaCodeBranch,
  FaMoneyBillWave,
  FaChartLine,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  const location = useLocation();

  const menus = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <FaTachometerAlt />,
    },
    {
      name: "Upload Notes",
      path: "/upload-notes",
      icon: <FaUpload />,
    },
    {
      name: "Users",
      path: "/users",
      icon: <FaUsers />,
    },
    {
      name: "Subjects",
      path: "/subjects",
      icon: <FaBook />,
    },
    {
      name: "Branches",
      path: "/branches",
      icon: <FaCodeBranch />,
    },
    {
      name: "Payments",
      path: "/payments",
      icon: <FaMoneyBillWave />,
    },
    {
      name: "Analytics",
      path: "/analytics",
      icon: <FaChartLine />,
    },
  ];

  return (
    <div
      style={{
        width: "270px",
        height: "100vh",
        background: "#111827",
        position: "fixed",
        left: 0,
        top: 0,
        padding: "30px 20px",
        borderRight: "1px solid rgba(255,255,255,.08)",
      }}
    >
      <h1
        style={{
          color: "#3b82f6",
          marginBottom: "40px",
          textAlign: "center",
        }}
      >
        StudyHub Admin
      </h1>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        {menus.map((menu) => (
          <Link
            key={menu.path}
            to={menu.path}
            style={{
              textDecoration: "none",
              color:
                location.pathname === menu.path
                  ? "#fff"
                  : "#94a3b8",
              background:
                location.pathname === menu.path
                  ? "#2563eb"
                  : "transparent",
              padding: "15px",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              transition: ".3s",
            }}
          >
            {menu.icon}
            {menu.name}
          </Link>
        ))}

        <button
          onClick={() => {
            localStorage.removeItem("adminToken");
            window.location.href = "/login";
          }}
          style={{
            marginTop: "30px",
            background: "#dc2626",
            color: "#fff",
            border: "none",
            padding: "15px",
            borderRadius: "10px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "16px",
          }}
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;