import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

function Contact() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "#fff",
        padding: "60px",
      }}
    >
      <div
        style={{
          maxWidth: "1300px",
          margin: "auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "40px",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "50px",
              marginBottom: "20px",
            }}
          >
            Contact Us
          </h1>

          <p
            style={{
              color: "#94a3b8",
              lineHeight: "32px",
              marginBottom: "40px",
            }}
          >
            Need help regarding Premium Notes, Payments,
            Downloads or your StudyHub account?
            Contact us anytime.
          </p>

          <div
            style={{
              display: "grid",
              gap: "25px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "20px",
                background: "#111827",
                padding: "22px",
                borderRadius: "15px",
              }}
            >
              <FaEnvelope
                style={{
                  fontSize: "24px",
                  color: "#3b82f6",
                }}
              />

              <div>
                <h3>Email</h3>
                <p style={{ color: "#94a3b8" }}>
                  vairalatharv@gmail.com
                </p>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "20px",
                background: "#111827",
                padding: "22px",
                borderRadius: "15px",
              }}
            >
              <FaPhone
                style={{
                  fontSize: "24px",
                  color: "#22c55e",
                }}
              />

              <div>
                <h3>Phone</h3>
                <p style={{ color: "#94a3b8" }}>
                  +91 7028167822
                </p>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "20px",
                background: "#111827",
                padding: "22px",
                borderRadius: "15px",
              }}
            >
              <FaMapMarkerAlt
                style={{
                  fontSize: "24px",
                  color: "#ef4444",
                }}
              />

              <div>
                <h3>Location</h3>
                <p style={{ color: "#94a3b8" }}>
                  Pune, Maharashtra, India
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            background: "#111827",
            padding: "35px",
            borderRadius: "20px",
          }}
        >
          <h2
            style={{
              marginBottom: "25px",
            }}
          >
            Send Message
          </h2>

          <div
            style={{
              display: "grid",
              gap: "20px",
            }}
          >
            <input
              type="text"
              placeholder="Your Name"
              style={{
                height: "55px",
                border: "none",
                borderRadius: "10px",
                background: "#1e293b",
                color: "#fff",
                padding: "0 18px",
              }}
            />

            <input
              type="email"
              placeholder="Email Address"
              style={{
                height: "55px",
                border: "none",
                borderRadius: "10px",
                background: "#1e293b",
                color: "#fff",
                padding: "0 18px",
              }}
            />

            <textarea
              rows="7"
              placeholder="Write your message..."
              style={{
                border: "none",
                borderRadius: "10px",
                background: "#1e293b",
                color: "#fff",
                padding: "18px",
                resize: "none",
              }}
            />

            <button
              style={{
                height: "58px",
                border: "none",
                borderRadius: "10px",
                background: "#2563eb",
                color: "#fff",
                fontWeight: "700",
                fontSize: "17px",
                cursor: "pointer",
              }}
            >
              <FaPaperPlane
                style={{
                  marginRight: "10px",
                }}
              />
              Send Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;