import { Link } from "react-router-dom";
import { FaBookOpen, FaArrowRight } from "react-icons/fa";

function SubjectCard({
  id,
  name,
  semester,
  totalNotes,
  image,
}) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,.05)",
        backdropFilter: "blur(15px)",
        border: "1px solid rgba(255,255,255,.08)",
        borderRadius: "20px",
        overflow: "hidden",
        transition: ".35s",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-10px)";
        e.currentTarget.style.boxShadow =
          "0 20px 45px rgba(37,99,235,.25)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0px)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <img
        src={
          image ||
          "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=900"
        }
        alt={name}
        style={{
          width: "100%",
          height: "220px",
          objectFit: "cover",
        }}
      />

      <div style={{ padding: "25px" }}>
        <span
          style={{
            background: "#2563eb",
            color: "#fff",
            padding: "6px 15px",
            borderRadius: "20px",
            fontSize: "13px",
          }}
        >
          Semester {semester}
        </span>

        <h2
          style={{
            marginTop: "20px",
            fontSize: "25px",
            color: "#fff",
          }}
        >
          {name}
        </h2>

        <p
          style={{
            marginTop: "12px",
            color: "#94a3b8",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <FaBookOpen />
          {totalNotes} Notes Available
        </p>

        <Link
          to={`/subject/${id}`}
          style={{
            marginTop: "25px",
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            color: "#3b82f6",
            fontWeight: "700",
          }}
        >
          Explore Subject
          <FaArrowRight />
        </Link>
      </div>
    </div>
  );
}

export default SubjectCard;