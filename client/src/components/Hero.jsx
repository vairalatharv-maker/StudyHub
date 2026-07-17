import { useNavigate } from "react-router-dom";
import {
  FaArrowRight,
  FaBookOpen,
  FaDownload,
  FaUserGraduate,
  FaStar,
} from "react-icons/fa";

function Hero() {
  const navigate = useNavigate();

  return (
    <section
      style={{
        minHeight: "90vh",
        background:
          "linear-gradient(135deg,#020617,#0f172a,#1e3a8a)",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        padding: "80px",
      }}
    >
      <div
        style={{
          flex: 1,
        }}
      >
        <span
          style={{
            background: "#2563eb",
            padding: "10px 18px",
            borderRadius: "30px",
            fontWeight: "700",
          }}
        >
          🚀 India's Premium Engineering Notes Platform
        </span>

        <h1
          style={{
            fontSize: "72px",
            marginTop: "30px",
            lineHeight: "90px",
          }}
        >
          Premium Notes
          <br />
          For Engineering
          <span style={{ color: "#3b82f6" }}>
            {" "}
            Students
          </span>
        </h1>

        <p
          style={{
            marginTop: "30px",
            color: "#cbd5e1",
            fontSize: "20px",
            lineHeight: "35px",
            maxWidth: "700px",
          }}
        >
          Buy handwritten notes, PYQs, assignments,
          practicals and premium PDFs for all engineering
          branches with instant download.
        </p>

        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "40px",
          }}
        >
          <button
            onClick={() => navigate("/branch")}
            style={{
              height: "60px",
              padding: "0 35px",
              background: "#2563eb",
              color: "#fff",
              border: "none",
              borderRadius: "12px",
              fontSize: "18px",
              cursor: "pointer",
              fontWeight: "700",
            }}
          >
            Explore Notes
            <FaArrowRight style={{ marginLeft: "10px" }} />
          </button>

          <button
            onClick={() => navigate("/premium")}
            style={{
              height: "60px",
              padding: "0 35px",
              background: "transparent",
              border: "2px solid #2563eb",
              color: "#fff",
              borderRadius: "12px",
              fontSize: "18px",
              cursor: "pointer",
            }}
          >
            Premium Plans
          </button>
        </div>

        <div
          style={{
            display: "flex",
            gap: "40px",
            marginTop: "60px",
          }}
        >
          <div>
            <h2>10K+</h2>
            <p style={{ color: "#94a3b8" }}>Premium PDFs</p>
          </div>

          <div>
            <h2>25K+</h2>
            <p style={{ color: "#94a3b8" }}>Students</p>
          </div>

          <div>
            <h2>4.9</h2>
            <p style={{ color: "#94a3b8" }}>
              <FaStar color="#f59e0b" /> Rating
            </p>
          </div>
        </div>
      </div>

      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: "500px",
            height: "500px",
            background:
              "linear-gradient(135deg,#2563eb,#1d4ed8)",
            borderRadius: "40px",
            display: "grid",
            placeItems: "center",
            boxShadow: "0 30px 80px rgba(37,99,235,.4)",
          }}
        >
          <div
            style={{
              textAlign: "center",
            }}
          >
            <FaBookOpen
              style={{
                fontSize: "90px",
                marginBottom: "30px",
              }}
            />

            <h1>StudyHub</h1>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "25px",
                marginTop: "35px",
                fontSize: "28px",
              }}
            >
              <FaDownload />
              <FaUserGraduate />
              <FaBookOpen />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;