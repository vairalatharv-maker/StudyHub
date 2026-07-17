import { Link } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaGraduationCap,
} from "react-icons/fa";

function Register() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#020617,#0f172a,#1e3a8a)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px",
      }}
    >
      <div
        style={{
          width: "500px",
          background: "rgba(255,255,255,.05)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,.08)",
          borderRadius: "25px",
          padding: "45px",
        }}
      >
        <div
          style={{
            width: "80px",
            height: "80px",
            background: "#2563eb",
            borderRadius: "20px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "#fff",
            fontSize: "34px",
            margin: "auto",
          }}
        >
          <FaGraduationCap />
        </div>

        <h1
          style={{
            textAlign: "center",
            color: "#fff",
            marginTop: "25px",
          }}
        >
          Create Account
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#94a3b8",
            marginBottom: "35px",
          }}
        >
          Join StudyHub Today
        </p>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            background: "#111827",
            borderRadius: "12px",
            padding: "0 18px",
            marginBottom: "18px",
          }}
        >
          <FaUser color="#3b82f6" />

          <input
            type="text"
            placeholder="Full Name"
            style={{
              flex: 1,
              height: "55px",
              marginLeft: "15px",
              background: "transparent",
              color: "#fff",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            background: "#111827",
            borderRadius: "12px",
            padding: "0 18px",
            marginBottom: "18px",
          }}
        >
          <FaEnvelope color="#3b82f6" />

          <input
            type="email"
            placeholder="Email Address"
            style={{
              flex: 1,
              height: "55px",
              marginLeft: "15px",
              background: "transparent",
              color: "#fff",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            background: "#111827",
            borderRadius: "12px",
            padding: "0 18px",
            marginBottom: "18px",
          }}
        >
          <FaPhone color="#3b82f6" />

          <input
            type="text"
            placeholder="Mobile Number"
            style={{
              flex: 1,
              height: "55px",
              marginLeft: "15px",
              background: "transparent",
              color: "#fff",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            background: "#111827",
            borderRadius: "12px",
            padding: "0 18px",
            marginBottom: "18px",
          }}
        >
          <FaLock color="#3b82f6" />

          <input
            type="password"
            placeholder="Password"
            style={{
              flex: 1,
              height: "55px",
              marginLeft: "15px",
              background: "transparent",
              color: "#fff",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            background: "#111827",
            borderRadius: "12px",
            padding: "0 18px",
          }}
        >
          <FaLock color="#3b82f6" />

          <input
            type="password"
            placeholder="Confirm Password"
            style={{
              flex: 1,
              height: "55px",
              marginLeft: "15px",
              background: "transparent",
              color: "#fff",
            }}
          />
        </div>

        <button
          style={{
            width: "100%",
            height: "58px",
            marginTop: "30px",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "12px",
            fontSize: "17px",
            fontWeight: "700",
            cursor: "pointer",
          }}
        >
          Create Account
        </button>

        <p
          style={{
            marginTop: "30px",
            color: "#94a3b8",
            textAlign: "center",
          }}
        >
          Already have an account?{" "}
          <Link
            to="/login"
            style={{
              color: "#3b82f6",
              fontWeight: "700",
            }}
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;