import { useNavigate, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaLock,
  FaShoppingCart,
  FaFilePdf,
} from "react-icons/fa";

function PDFViewer() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "#fff",
        padding: "40px",
      }}
    >
      <button
        onClick={() => navigate(-1)}
        style={{
          background: "#1e293b",
          color: "#fff",
          border: "none",
          padding: "12px 20px",
          borderRadius: "10px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginBottom: "30px",
        }}
      >
        <FaArrowLeft />
        Back
      </button>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "35px",
        }}
      >
        <div
          style={{
            background: "#111827",
            borderRadius: "20px",
            padding: "25px",
            border: "1px solid rgba(255,255,255,.08)",
          }}
        >
          <h2 style={{ marginBottom: "20px" }}>
            Preview PDF #{id}
          </h2>

          <div
            style={{
              height: "700px",
              background: "#fff",
              borderRadius: "15px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: "#111827",
              flexDirection: "column",
            }}
          >
            <FaFilePdf
              style={{
                fontSize: "90px",
                color: "#dc2626",
                marginBottom: "20px",
              }}
            />

            <h2>PDF Preview Area</h2>

            <p
              style={{
                marginTop: "15px",
                color: "#475569",
              }}
            >
              Premium PDF Preview
            </p>
          </div>
        </div>

        <div
          style={{
            background: "#111827",
            borderRadius: "20px",
            padding: "30px",
            border: "1px solid rgba(255,255,255,.08)",
            height: "fit-content",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "#2563eb",
              padding: "8px 18px",
              borderRadius: "30px",
              marginBottom: "20px",
            }}
          >
            <FaLock />
            Premium
          </div>

          <h2>Complete Handwritten Notes</h2>

          <p
            style={{
              color: "#94a3b8",
              marginTop: "15px",
              lineHeight: "30px",
            }}
          >
            Full premium notes with important questions,
            solved numericals, PYQs and exam preparation.
          </p>

          <h1
            style={{
              color: "#3b82f6",
              marginTop: "30px",
            }}
          >
            ₹99
          </h1>

          <button
            onClick={() => navigate("/payment")}
            style={{
              width: "100%",
              height: "55px",
              marginTop: "25px",
              border: "none",
              borderRadius: "12px",
              background: "#2563eb",
              color: "#fff",
              fontSize: "17px",
              fontWeight: "700",
              cursor: "pointer",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <FaShoppingCart />
            Buy Now
          </button>

          <hr
            style={{
              margin: "30px 0",
              borderColor: "#1e293b",
            }}
          />

          <p style={{ color: "#94a3b8" }}>
            ✔ Lifetime Access
          </p>

          <p
            style={{
              color: "#94a3b8",
              marginTop: "12px",
            }}
          >
            ✔ Instant Download
          </p>

          <p
            style={{
              color: "#94a3b8",
              marginTop: "12px",
            }}
          >
            ✔ High Quality PDF
          </p>

          <p
            style={{
              color: "#94a3b8",
              marginTop: "12px",
            }}
          >
            ✔ Mobile Friendly
          </p>
        </div>
      </div>
    </div>
  );
}

export default PDFViewer;