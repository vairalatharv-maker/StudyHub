import { useNavigate, useParams } from "react-router-dom";

function Notes() {
  const navigate = useNavigate();
  const { id } = useParams();

  const notes = [
    {
      id: 1,
      title: "Complete Handwritten Notes",
      type: "Premium PDF",
      pages: 128,
      price: 99,
    },
    {
      id: 2,
      title: "Exam Important Notes",
      type: "Premium PDF",
      pages: 82,
      price: 79,
    },
    {
      id: 3,
      title: "Question Bank",
      type: "Premium PDF",
      pages: 156,
      price: 149,
    },
    {
      id: 4,
      title: "Previous Year Questions",
      type: "Premium PDF",
      pages: 104,
      price: 59,
    },
    {
      id: 5,
      title: "Assignment Solution",
      type: "Premium PDF",
      pages: 66,
      price: 49,
    },
    {
      id: 6,
      title: "Practical File",
      type: "Premium PDF",
      pages: 92,
      price: 89,
    },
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
        Premium Notes
      </h1>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: "40px",
        }}
      >
        Subject ID : {id}
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(350px,1fr))",
          gap: "30px",
        }}
      >
        {notes.map((note) => (
          <div
            key={note.id}
            style={{
              background: "#111827",
              borderRadius: "20px",
              padding: "30px",
              border: "1px solid rgba(255,255,255,.08)",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "180px",
                background:
                  "linear-gradient(135deg,#2563eb,#1d4ed8)",
                borderRadius: "15px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "70px",
              }}
            >
              📄
            </div>

            <h2
              style={{
                marginTop: "25px",
                marginBottom: "12px",
              }}
            >
              {note.title}
            </h2>

            <p style={{ color: "#94a3b8" }}>
              {note.type}
            </p>

            <p
              style={{
                marginTop: "10px",
                color: "#94a3b8",
              }}
            >
              {note.pages} Pages
            </p>

            <h2
              style={{
                marginTop: "20px",
                color: "#3b82f6",
              }}
            >
              ₹{note.price}
            </h2>

            <div
              style={{
                display: "flex",
                gap: "15px",
                marginTop: "25px",
              }}
            >
              <button
                onClick={() => navigate(`/viewer/${note.id}`)}
                style={{
                  flex: 1,
                  height: "50px",
                  border: "none",
                  borderRadius: "10px",
                  background: "#1e293b",
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                Preview
              </button>

              <button
                onClick={() => navigate("/payment")}
                style={{
                  flex: 1,
                  height: "50px",
                  border: "none",
                  borderRadius: "10px",
                  background: "#2563eb",
                  color: "#fff",
                  fontWeight: "700",
                  cursor: "pointer",
                }}
              >
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Notes;