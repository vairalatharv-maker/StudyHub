import { Link, useLocation } from "react-router-dom";
import { FaChevronRight, FaHome } from "react-icons/fa";

function Breadcrumb() {
  const location = useLocation();

  const pathnames = location.pathname
    .split("/")
    .filter((x) => x);

  return (
    <div
      style={{
        background: "#111827",
        borderBottom: "1px solid rgba(255,255,255,.08)",
        padding: "16px 8%",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "10px",
          color: "#94a3b8",
          fontSize: "15px",
        }}
      >
        <Link
          to="/"
          style={{
            color: "#3b82f6",
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <FaHome />
          Home
        </Link>

        {pathnames.map((value, index) => {
          const to = "/" + pathnames.slice(0, index + 1).join("/");
          const isLast = index === pathnames.length - 1;

          return (
            <div
              key={to}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <FaChevronRight
                style={{
                  fontSize: "12px",
                  color: "#64748b",
                }}
              />

              {isLast ? (
                <span
                  style={{
                    color: "#ffffff",
                    fontWeight: "600",
                    textTransform: "capitalize",
                  }}
                >
                  {decodeURIComponent(value)}
                </span>
              ) : (
                <Link
                  to={to}
                  style={{
                    color: "#3b82f6",
                    textDecoration: "none",
                    textTransform: "capitalize",
                  }}
                >
                  {decodeURIComponent(value)}
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Breadcrumb;