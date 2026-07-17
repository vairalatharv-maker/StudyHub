import { FaLock, FaCreditCard, FaCheckCircle } from "react-icons/fa";

function Payment() {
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
          maxWidth: "1200px",
          margin: "auto",
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr",
          gap: "40px",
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
          <h1
            style={{
              marginBottom: "30px",
            }}
          >
            Complete Payment
          </h1>

          <div
            style={{
              display: "grid",
              gap: "20px",
            }}
          >
            <input
              type="text"
              placeholder="Card Holder Name"
              style={{
                height: "58px",
                borderRadius: "12px",
                background: "#1e293b",
                color: "#fff",
                padding: "0 20px",
                border: "none",
              }}
            />

            <input
              type="text"
              placeholder="Card Number"
              style={{
                height: "58px",
                borderRadius: "12px",
                background: "#1e293b",
                color: "#fff",
                padding: "0 20px",
                border: "none",
              }}
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "20px",
              }}
            >
              <input
                type="text"
                placeholder="MM / YY"
                style={{
                  height: "58px",
                  borderRadius: "12px",
                  background: "#1e293b",
                  color: "#fff",
                  padding: "0 20px",
                  border: "none",
                }}
              />

              <input
                type="password"
                placeholder="CVV"
                style={{
                  height: "58px",
                  borderRadius: "12px",
                  background: "#1e293b",
                  color: "#fff",
                  padding: "0 20px",
                  border: "none",
                }}
              />
            </div>

            <button
              style={{
                height: "60px",
                border: "none",
                borderRadius: "12px",
                background: "#2563eb",
                color: "#fff",
                fontSize: "18px",
                fontWeight: "700",
                cursor: "pointer",
                marginTop: "10px",
              }}
            >
              Pay ₹299
            </button>
          </div>
        </div>

        <div
          style={{
            background: "#111827",
            borderRadius: "20px",
            padding: "35px",
            border: "1px solid rgba(255,255,255,.08)",
            height: "fit-content",
          }}
        >
          <h2>Order Summary</h2>

          <div
            style={{
              marginTop: "25px",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>Premium Membership</span>
            <strong>₹299</strong>
          </div>

          <div
            style={{
              marginTop: "15px",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>GST</span>
            <strong>₹0</strong>
          </div>

          <hr
            style={{
              margin: "25px 0",
              borderColor: "#1e293b",
            }}
          />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "22px",
              fontWeight: "700",
            }}
          >
            <span>Total</span>
            <span style={{ color: "#3b82f6" }}>
              ₹299
            </span>
          </div>

          <div
            style={{
              marginTop: "35px",
              display: "grid",
              gap: "18px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <FaCheckCircle color="#22c55e" />
              Instant Access
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <FaLock color="#22c55e" />
              Secure Payment
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <FaCreditCard color="#22c55e" />
              Razorpay Integration
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;