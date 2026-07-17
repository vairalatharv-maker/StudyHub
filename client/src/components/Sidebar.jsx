import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaBook,
  FaLayerGroup,
  FaGraduationCap,
  FaCrown,
  FaUser,
  FaCreditCard,
  FaInfoCircle,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  const location = useLocation();

  const menus = [
    {
      name: "Home",
      path: "/",
      icon: <FaHome />,
    },
    {
      name: "Branches",
      path: "/branch",
      icon: <FaLayerGroup />,
    },
    {
      name: "Subjects",
      path: "/subject",
      icon: <FaBook />,
    },
    {
      name: "Notes",
      path: "/notes",
      icon: <FaGraduationCap />,
    },
    {
      name: "Premium",
      path: "/premium",
      icon: <FaCrown />,
    },
    {
      name: "Payment",
      path: "/payment",
      icon: <FaCreditCard />,
    },
    {
      name: "Profile",
      path: "/profile",
      icon: <FaUser />,
    },
    {
      name: "About",
      path: "/about",
      icon: <FaInfoCircle />,
    },
  ];

  return (
    <aside
      style={{
        width: "260px",
        height: "100vh",
        background: "#111827",
        position: "fixed",
        left: 0,
        top: 0,
        borderRight: "1px solid rgba(255,255,255,.08)",
        padding: "30px 20px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h1
        style={{
          color: "#2563eb",
          textAlign: "center",
          marginBottom: "40px",
          fontSize: "30px",
        }}
      >
        StudyHub
      </h1>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          flex: 1,
        }}
      >
        {menus.map((menu) => (
          <Link
            key={menu.name}
            to={menu.path}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              padding: "14px 18px",
              borderRadius: "12px",
              textDecoration: "none",
              color:
                location.pathname === menu.path
                  ? "#fff"
                  : "#cbd5e1",
              background:
                location.pathname === menu.path
                  ? "#2563eb"
                  : "transparent",
              transition: ".3s",
            }}
          >
            {menu.icon}
            {menu.name}
          </Link>
        ))}
      </div>

      <button
        onClick={() => {
          localStorage.removeItem("studyhub_token");
          localStorage.removeItem("studyhub_user");
          window.location.href = "/login";
        }}
        style={{
          width: "100%",
          height: "50px",
          background: "#dc2626",
          color: "#fff",
          border: "none",
          borderRadius: "12px",
          cursor: "pointer",
          fontWeight: "600",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <FaSignOutAlt />
        Logout
      </button>
    </aside>
  );
}

export default Sidebar;