import {
  FaUserCircle,
  FaEnvelope,
  FaPhone,
  FaGraduationCap,
  FaUniversity,
  FaEdit,
  FaDownload,
  FaBookOpen,
} from "react-icons/fa";

function Profile() {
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
          gridTemplateColumns: "380px 1fr",
          gap: "35px",
        }}
      >
        <div
          style={{
            background: "#111827",
            borderRadius: "20px",
            padding: "35px",
            textAlign: "center",
            border: "1px solid rgba(255,255,255,.08)",
          }}
        >
          <FaUserCircle
            style={{
              fontSize: "130px",
              color: "#3b82f6",
            }}
          />

          <h2 style={{ marginTop: "20px" }}>
            Atharv Vairal
          </h2>

          <p
            style={{
              color: "#94a3b8",
              marginTop: "10px",
            }}
          >
            Premium Member
          </p>

          <button
            style={{
              marginTop: "30px",
              width: "100%",
              height: "55px",
              background: "#2563eb",
              color: "#fff",
              border: "none",
              borderRadius: "12px",
              cursor: "pointer",
              fontWeight: "700",
            }}
          >
            <FaEdit style={{ marginRight: "10px" }} />
            Edit Profile
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gap: "30px",
          }}
        >
          <div
            style={{
              background: "#111827",
              borderRadius: "20px",
              padding: "35px",
              border: "1px solid rgba(255,255,255,.08)",
            }}
          >
            <h2>Personal Information</h2>

            <div
              style={{
                marginTop: "30px",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "25px",
              }}
            >
              <div>
                <p style={{ color: "#94a3b8" }}>
                  <FaEnvelope /> Email
                </p>

                <h3>atharv@email.com</h3>
              </div>

              <div>
                <p style={{ color: "#94a3b8" }}>
                  <FaPhone /> Mobile
                </p>

                <h3>9876543210</h3>
              </div>

              <div>
                <p style={{ color: "#94a3b8" }}>
                  <FaGraduationCap /> Branch
                </p>

                <h3>Information Technology</h3>
              </div>

              <div>
                <p style={{ color: "#94a3b8" }}>
                  <FaUniversity /> University
                </p>

                <h3>SPPU Pune</h3>
              </div>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "20px",
            }}
          >
            <div
              style={{
                background: "#111827",
                padding: "30px",
                borderRadius: "20px",
                textAlign: "center",
              }}
            >
              <FaBookOpen
                style={{
                  fontSize: "35px",
                  color: "#3b82f6",
                }}
              />

              <h2 style={{ marginTop: "15px" }}>
                24
              </h2>

              <p style={{ color: "#94a3b8" }}>
                Purchased Notes
              </p>
            </div>

            <div
              style={{
                background: "#111827",
                padding: "30px",
                borderRadius: "20px",
                textAlign: "center",
              }}
            >
              <FaDownload
                style={{
                  fontSize: "35px",
                  color: "#22c55e",
                }}
              />

              <h2 style={{ marginTop: "15px" }}>
                156
              </h2>

              <p style={{ color: "#94a3b8" }}>
                Downloads
              </p>
            </div>

            <div
              style={{
                background: "#111827",
                padding: "30px",
                borderRadius: "20px",
                textAlign: "center",
              }}
            >
              <FaGraduationCap
                style={{
                  fontSize: "35px",
                  color: "#f59e0b",
                }}
              />

              <h2 style={{ marginTop: "15px" }}>
                Premium
              </h2>

              <p style={{ color: "#94a3b8" }}>
                Membership
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;