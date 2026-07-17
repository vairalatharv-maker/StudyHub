import { useNavigate, useParams } from "react-router-dom";

function Semester() {
  const navigate = useNavigate();
  const { id } = useParams();

  const semesters = [
    { id: 1, name: "Semester 1" },
    { id: 2, name: "Semester 2" },
    { id: 3, name: "Semester 3" },
    { id: 4, name: "Semester 4" },
    { id: 5, name: "Semester 5" },
    { id: 6, name: "Semester 6" },
    { id: 7, name: "Semester 7" },
    { id: 8, name: "Semester 8" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "#fff",
        padding: "50px",
      }}
    >
      <h1
        style={{
          fontSize: "45px",
          marginBottom: "10px",
        }}
      >
        Select Semester
      </h1>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: "40px",
        }}
      >
        Branch ID : {id}
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "30px",
        }}
      >
        {semesters.map((semester) => (
          <div
            key={semester.id}
            onClick={() =>
              navigate(`/subject/${semester.id}`)
            }
            style={{
              background: "#111827",
              borderRadius: "18px",
              padding: "40px",
              cursor: "pointer",
              textAlign: "center",
              border: "1px solid rgba(255,255,255,.08)",
              transition: ".3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.background = "#1e293b";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.background = "#111827";
            }}
          >
            <h2
              style={{
                fontSize: "28px",
                marginBottom: "15px",
              }}
            >
              {semester.name}
            </h2>

            <button
              style={{
                marginTop: "20px",
                background: "#2563eb",
                color: "#fff",
                border: "none",
                padding: "12px 30px",
                borderRadius: "10px",
                cursor: "pointer",
                fontWeight: "700",
              }}
            >
              Open Semester
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Semester;