import { useNavigate } from "react-router-dom";
import {
  FaCheckCircle,
  FaCrown,
  FaDownload,
  FaInfinity,
  FaFilePdf,
  FaShieldAlt,
} from "react-icons/fa";

function Premium() {
  const navigate = useNavigate();

  const features = [
    "Unlimited Premium Notes",
    "Previous Year Question Papers",
    "Assignments & Practical Files",
    "Handwritten Notes",
    "Lifetime Access",
    "Instant Download",
    "Regular Updates",
    "Premium Support",
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "#fff",
        padding: "70px",
      }}
    >
      <div
        style={{
          textAlign: "center",
          marginBottom: "60px",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            background: "#f59e0b",
            color: "#111827",
            padding: "10px 22px",
            borderRadius: "30px",
            fontWeight: "700",
          }}
        >
          <FaCrown />
          PREMIUM MEMBERSHIP
        </div>

        <h1
          style={{
            fontSize: "60px",
            marginTop: "25px",
          }}
        >
          Upgrade Your Learning
        </h1>

        <p
          style={{
            color: "#94a3b8",
            marginTop: "20px",
            fontSize: "20px",
          }}
        >
          Get unlimited access to premium engineering study material.
        </p>
      </div>

      <div
        style={{
          maxWidth: "1200px",
          margin: "auto",
          display: "grid",
          gridTemplateColumns: "1fr 420px",
          gap: "40px",
        }}
      >
        <div
          style={{
            background: "#111827",
            borderRadius: "25px",
            padding: "40px",
            border: "1px solid rgba(255,255,255,.08)",
          }}
        >
          <h2
            style={{
              marginBottom: "30px",
            }}
          >
            Premium Benefits
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2,1fr)",
              gap: "25px",
            }}
          >
            {features.map((feature, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "15px",
                  background: "#1e293b",
                  padding: "18px",
                  borderRadius: "15px",
                }}
              >
                <FaCheckCircle color="#22c55e" />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "20px",
              marginTop: "45px",
            }}
          >
            <div
              style={{
                background: "#1e293b",
                borderRadius: "15px",
                padding: "25px",
                textAlign: "center",
              }}
            >
              <FaDownload
                style={{
                  fontSize: "30px",
                  color: "#3b82f6",
                }}
              />

              <h2 style={{ marginTop: "15px" }}>10K+</h2>

              <p style={{ color: "#94a3b8" }}>
                Premium PDFs
              </p>
            </div>

            <div
              style={{
                background: "#1e293b",
                borderRadius: "15px",
                padding: "25px",
                textAlign: "center",
              }}
            >
              <FaInfinity
                style={{
                  fontSize: "30px",
                  color: "#3b82f6",
                }}
              />

              <h2 style={{ marginTop: "15px" }}>
                Lifetime
              </h2>

              <p style={{ color: "#94a3b8" }}>
                Access
              </p>
            </div>

            <div
              style={{
                background: "#1e293b",
                borderRadius: "15px",
                padding: "25px",
                textAlign: "center",
              }}
            >
              <FaShieldAlt
                style={{
                  fontSize: "30px",
                  color: "#3b82f6",
                }}
              />

              <h2 style={{ marginTop: "15px" }}>
                Secure
              </h2>

              <p style={{ color: "#94a3b8" }}>
                Payment
              </p>
            </div>
          </div>
        </div>

        <div
          style={{
            background: "#111827",
            borderRadius: "25px",
            padding: "40px",
            border: "2px solid #2563eb",
            textAlign: "center",
          }}
        >
          <FaFilePdf
            style={{
              fontSize: "70px",
              color: "#2563eb",
            }}
          />

          <h2
            style={{
              marginTop: "25px",
            }}
          >
            Premium Plan
          </h2>

          <h1
            style={{
              fontSize: "55px",
              color: "#3b82f6",
              marginTop: "20px",
            }}
          >
            ₹299
          </h1>

          <p
            style={{
              color: "#94a3b8",
              marginTop: "10px",
            }}
          >
            One Time Payment
          </p>

          <button
            onClick={() => navigate("/payment")}
            style={{
              width: "100%",
              height: "60px",
              marginTop: "35px",
              border: "none",
              borderRadius: "12px",
              background: "#2563eb",
              color: "#fff",
              fontSize: "18px",
              fontWeight: "700",
              cursor: "pointer",
            }}
          >
            Buy Premium
          </button>

          <p
            style={{
              marginTop: "25px",
              color: "#94a3b8",
            }}
          >
            ✔ Instant Access
          </p>

          <p
            style={{
              marginTop: "10px",
              color: "#94a3b8",
            }}
          >
            ✔ Unlimited Downloads
          </p>

          <p
            style={{
              marginTop: "10px",
              color: "#94a3b8",
            }}
          >
            ✔ Lifetime Updates
          </p>
        </div>
      </div>
    </div>
  );
}

export default Premium;