import {
  FaUsers,
  FaBookOpen,
  FaDownload,
  FaUniversity,
} from "react-icons/fa";

function Stats() {
  const stats = [
    {
      title: "Students",
      value: "25K+",
      icon: <FaUsers />,
      color: "#2563eb",
    },
    {
      title: "Premium Notes",
      value: "10K+",
      icon: <FaBookOpen />,
      color: "#22c55e",
    },
    {
      title: "Downloads",
      value: "1M+",
      icon: <FaDownload />,
      color: "#f59e0b",
    },
    {
      title: "Colleges",
      value: "150+",
      icon: <FaUniversity />,
      color: "#ef4444",
    },
  ];

  return (
    <section
      style={{
        background: "#0f172a",
        color: "#fff",
        padding: "90px 8%",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "30px",
        }}
      >
        {stats.map((item, index) => (
          <div
            key={index}
            style={{
              background: "#111827",
              borderRadius: "20px",
              padding: "35px",
              textAlign: "center",
              border: "1px solid rgba(255,255,255,.08)",
              transition: ".3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <div
              style={{
                width: "80px",
                height: "80px",
                margin: "auto",
                borderRadius: "20px",
                background: item.color,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "30px",
              }}
            >
              {item.icon}
            </div>

            <h1
              style={{
                marginTop: "25px",
                fontSize: "42px",
              }}
            >
              {item.value}
            </h1>

            <p
              style={{
                color: "#94a3b8",
                marginTop: "10px",
                fontSize: "18px",
              }}
            >
              {item.title}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;