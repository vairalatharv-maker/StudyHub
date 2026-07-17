import { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";

function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(`Subscribed Successfully!\n${email}`);

    setEmail("");
  };

  return (
    <section
      style={{
        background:
          "linear-gradient(135deg,#2563eb,#1d4ed8)",
        padding: "90px 8%",
        color: "#fff",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "auto",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "52px",
            marginBottom: "20px",
          }}
        >
          Stay Updated
        </h1>

        <p
          style={{
            fontSize: "20px",
            opacity: ".9",
            marginBottom: "45px",
            lineHeight: "34px",
          }}
        >
          Subscribe to receive latest premium notes,
          exam updates, previous year papers and
          exclusive offers directly in your inbox.
        </p>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            gap: "18px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <input
            type="email"
            required
            value={email}
            placeholder="Enter your email address"
            onChange={(e) => setEmail(e.target.value)}
            style={{
              flex: 1,
              minWidth: "320px",
              maxWidth: "550px",
              height: "62px",
              borderRadius: "12px",
              border: "none",
              padding: "0 22px",
              fontSize: "17px",
            }}
          />

          <button
            type="submit"
            style={{
              height: "62px",
              padding: "0 35px",
              background: "#0f172a",
              color: "#fff",
              border: "none",
              borderRadius: "12px",
              cursor: "pointer",
              fontWeight: "700",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "17px",
            }}
          >
            <FaPaperPlane />
            Subscribe
          </button>
        </form>

        <p
          style={{
            marginTop: "25px",
            opacity: ".8",
          }}
        >
          No Spam • Unsubscribe Anytime
        </p>
      </div>
    </section>
  );
}

export default Newsletter;