import { FaBookOpen, FaDownload, FaUniversity, FaUserGraduate } from "react-icons/fa";

function Dashboard() {
  const cards = [
    {
      title: "Purchased Notes",
      value: "24",
      icon: <FaBookOpen />,
      color: "#2563eb",
    },
    {
      title: "Downloads",
      value: "156",
      icon: <FaDownload />,
      color: "#16a34a",
    },
    {
      title: "Subjects",
      value: "18",
      icon: <FaUniversity />,
      color: "#f59e0b",
    },
    {
      title: "Profile",
      value: "100%",
      icon: <FaUserGraduate />,
      color: "#dc2626",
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
          marginBottom: "10px",
        }}
      >
        Student Dashboard
      </h1>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: "40px",
        }}
      >
        Welcome back to StudyHub
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "25px",
        }}
      >
        {cards.map((card, index) => (
          <div
            key={index}
            style={{
              background: "#111827",
              borderRadius: "20px",
              padding: "30px",
              border: "1px solid rgba(255,255,255,.08)",
            }}
          >
            <div
              style={{
                width: "70px",
                height: "70px",
                borderRadius: "18px",
                background: card.color,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "28px",
                marginBottom: "25px",
              }}
            >
              {card.icon}
            </div>

            <h2
              style={{
                fontSize: "38px",
                marginBottom: "10px",
              }}
            >
              {card.value}
            </h2>

            <p
              style={{
                color: "#94a3b8",
                fontSize: "18px",
              }}
            >
              {card.title}
            </p>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: "45px",
          background: "#111827",
          borderRadius: "20px",
          padding: "30px",
          border: "1px solid rgba(255,255,255,.08)",
        }}
      >
        <h2
          style={{
            marginBottom: "20px",
          }}
        >
          Recent Downloads
        </h2>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr>
              <th align="left">Subject</th>
              <th align="left">Semester</th>
              <th align="left">Date</th>
              <th align="left">Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td style={{ padding: "15px 0" }}>Data Structures</td>
              <td>Semester 3</td>
              <td>11 Jul 2026</td>
              <td style={{ color: "#22c55e" }}>Downloaded</td>
            </tr>

            <tr>
              <td style={{ padding: "15px 0" }}>DBMS</td>
              <td>Semester 4</td>
              <td>10 Jul 2026</td>
              <td style={{ color: "#22c55e" }}>Downloaded</td>
            </tr>

            <tr>
              <td style={{ padding: "15px 0" }}>Machine Learning</td>
              <td>Semester 6</td>
              <td>09 Jul 2026</td>
              <td style={{ color: "#22c55e" }}>Downloaded</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;