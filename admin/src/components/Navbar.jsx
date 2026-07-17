import {
  FaBell,
  FaSearch,
  FaUserCircle,
} from "react-icons/fa";

function Navbar() {
  return (
    <header
      style={{
        marginLeft: "270px",
        height: "75px",
        background: "#111827",
        borderBottom: "1px solid rgba(255,255,255,.08)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 35px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
          background: "#1e293b",
          padding: "12px 18px",
          borderRadius: "12px",
          width: "380px",
        }}
      >
        <FaSearch color="#94a3b8" />

        <input
          type="text"
          placeholder="Search..."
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
          gap: "25px",
        }}
      >
        <div
          style={{
            position: "relative",
            cursor: "pointer",
          }}
        >
          <FaBell
            style={{
              color: "#fff",
              fontSize: "22px",
            }}
          />

          <span
            style={{
              position: "absolute",
              top: "-6px",
              right: "-6px",
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              background: "#ef4444",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <FaUserCircle
            style={{
              fontSize: "42px",
              color: "#3b82f6",
            }}
          />

          <div>
            <h4
              style={{
                color: "#fff",
                margin: 0,
              }}
            >
              Admin
            </h4>

            <p
              style={{
                color: "#94a3b8",
                margin: 0,
                fontSize: "13px",
              }}
            >
              StudyHub Administrator
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;