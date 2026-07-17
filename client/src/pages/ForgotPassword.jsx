import { useState } from "react";
import { Link } from "react-router-dom";
import { FaEnvelope, FaArrowLeft } from "react-icons/fa";

function ForgotPassword() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      "Password reset link has been sent to your email."
    );

    setEmail("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "500px",
          background: "#111827",
          padding: "40px",
          borderRadius: "20px",
          border: "1px solid rgba(255,255,255,.08)",
        }}
      >
        <h1
          style={{
            color: "#fff",
            marginBottom: "15px",
            textAlign: "center",
          }}
        >
          Forgot Password
        </h1>

        <p
          style={{
            color: "#94a3b8",
            textAlign: "center",
            marginBottom: "35px",
            lineHeight: "28px",
          }}
        >
          Enter your registered email address and we'll
          send you a password reset link.
        </p>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "#1e293b",
              borderRadius: "10px",
              padding: "0 18px",
            }}
          >
            <FaEnvelope color="#3b82f6" />

            <input
              type="email"
              required
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                flex: 1,
                height: "55px",
                border: "none",
                background: "transparent",
                color: "#fff",
                paddingLeft: "15px",
                fontSize: "16px",
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              height: "55px",
              background: "#2563eb",
              border: "none",
              borderRadius: "10px",
              color: "#fff",
              fontSize: "17px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Send Reset Link
          </button>
        </form>

        <div
          style={{
            marginTop: "30px",
            textAlign: "center",
          }}
        >
          <Link
            to="/login"
            style={{
              color: "#3b82f6",
              textDecoration: "none",
              fontWeight: "600",
            }}
          >
            <FaArrowLeft style={{ marginRight: "8px" }} />
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;