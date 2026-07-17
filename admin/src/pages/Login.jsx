import { useNavigate } from "react-router-dom";
import { FaLock, FaUserShield } from "react-icons/fa";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (
      email === "vairalatharv@gmail.com" &&
      password === "atharv@789"
    ) {
      localStorage.setItem("adminToken", "studyhub_admin");
      navigate("/dashboard");
    } else {
      alert("Invalid Admin Credentials");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <form
        onSubmit={handleLogin}
        style={{
          width: "420px",
          background: "#111827",
          padding: "40px",
          borderRadius: "20px",
        }}
      >
        <div
          style={{
            textAlign: "center",
            color: "#3b82f6",
            fontSize: "70px",
          }}
        >
          <FaUserShield />
        </div>

        <h1
          style={{
            color: "#fff",
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          Admin Login
        </h1>

        <input
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            height: "55px",
            marginBottom: "20px",
            background: "#1e293b",
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            padding: "0 20px",
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            height: "55px",
            marginBottom: "30px",
            background: "#1e293b",
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            padding: "0 20px",
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            height: "55px",
            border: "none",
            borderRadius: "10px",
            background: "#2563eb",
            color: "#fff",
            fontWeight: "700",
            cursor: "pointer",
          }}
        >
          <FaLock style={{ marginRight: "10px" }} />
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;