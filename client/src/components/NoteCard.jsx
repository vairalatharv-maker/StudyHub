import { FaFilePdf, FaStar, FaEye } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function NoteCard({ note }) {
  const navigate = useNavigate();

  return (
    <div
      style={{
        background: "#111827",
        borderRadius: "20px",
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,.08)",
        transition: ".3s",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-8px)";
        e.currentTarget.style.boxShadow =
          "0 20px 45px rgba(37,99,235,.25)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div
        style={{
          height: "220px",
          background:
            "linear-gradient(135deg,#2563eb,#1d4ed8)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#fff",
          fontSize: "70px",
        }}
      >
        <FaFilePdf />
      </div>

      <div style={{ padding: "25px" }}>
        <h2
          style={{
            color: "#fff",
            fontSize: "22px",
            marginBottom: "12px",
          }}
        >
          {note?.title}
        </h2>

        <p
          style={{
            color: "#94a3b8",
            marginBottom: "18px",
          }}
        >
          {note?.subject}
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "18px",
            color: "#94a3b8",
          }}
        >
          <span>
            <FaStar color="#f59e0b" /> {note?.rating || 5}
          </span>

          <span>
            <FaEye /> {note?.views || 0}
          </span>
        </div>

        <h2
          style={{
            color: "#3b82f6",
            marginBottom: "20px",
          }}
        >
          ₹{note?.price}
        </h2>

        <button
          onClick={() => navigate(`/notes/${note?._id}`)}
          style={{
            width: "100%",
            height: "50px",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "700",
          }}
        >
          View Details
        </button>
      </div>
    </div>
  );
}

export default NoteCard;