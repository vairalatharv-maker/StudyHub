import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaLock } from "react-icons/fa";

function ResetPassword() {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    alert("Password Reset Successfully");

    navigate("/login");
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
            textAlign: "center",
            marginBottom: "15px",
          }}
        >
          Reset Password
        </h1>

        <p
          style={{
            color: "#94a3b8",
            textAlign: "center",
            marginBottom: "35px",
          }}
        >
          Enter your new password below.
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
            <FaLock color="#3b82f6" />

            <input
              type="password"
              required
              placeholder="New Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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

          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "#1e293b",
              borderRadius: "10px",
              padding: "0 18px",
            }}
          >
            <FaLock color="#3b82f6" />

            <input
              type="password"
              required
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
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
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
}

export default ResetPassword;