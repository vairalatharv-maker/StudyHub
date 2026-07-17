import { useNavigate } from "react-router-dom";
import {
  FaBook,
  FaArrowRight,
} from "react-icons/fa";

function CategoryCard({ title, description, image, link }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(link)}
      style={{
        background: "#111827",
        borderRadius: "20px",
        overflow: "hidden",
        cursor: "pointer",
        border: "1px solid rgba(255,255,255,.08)",
        transition: ".35s",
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
      <img
        src={image}
        alt={title}
        style={{
          width: "100%",
          height: "220px",
          objectFit: "cover",
        }}
      />

      <div
        style={{
          padding: "25px",
        }}
      >
        <div
          style={{
            width: "60px",
            height: "60px",
            borderRadius: "15px",
            background: "#2563eb",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "#fff",
            fontSize: "24px",
            marginBottom: "20px",
          }}
        >
          <FaBook />
        </div>

        <h2
          style={{
            color: "#fff",
            marginBottom: "12px",
            fontSize: "24px",
          }}
        >
          {title}
        </h2>

        <p
          style={{
            color: "#94a3b8",
            lineHeight: "28px",
            marginBottom: "25px",
          }}
        >
          {description}
        </p>

        <button
          style={{
            width: "100%",
            height: "50px",
            border: "none",
            borderRadius: "10px",
            background: "#2563eb",
            color: "#fff",
            fontWeight: "700",
            cursor: "pointer",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px",
          }}
        >
          Explore
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
}

export default CategoryCard;