import {
  FaBookOpen,
  FaDownload,
  FaLock,
  FaCreditCard,
  FaMobileAlt,
  FaHeadset,
} from "react-icons/fa";

function FeatureSection() {
  const features = [
    {
      icon: <FaBookOpen />,
      title: "Premium Notes",
      description:
        "High quality handwritten notes prepared by toppers.",
    },
    {
      icon: <FaDownload />,
      title: "Instant Download",
      description:
        "Download your PDF immediately after successful payment.",
    },
    {
      icon: <FaLock />,
      title: "Secure Access",
      description:
        "Protected premium PDFs with lifetime access.",
    },
    {
      icon: <FaCreditCard />,
      title: "Secure Payment",
      description:
        "Fast and secure payments using Razorpay.",
    },
    {
      icon: <FaMobileAlt />,
      title: "Mobile Friendly",
      description:
        "Access notes on mobile, tablet and desktop.",
    },
    {
      icon: <FaHeadset />,
      title: "24×7 Support",
      description:
        "Get quick help whenever you need assistance.",
    },
  ];

  return (
    <section
      style={{
        background: "#020617",
        color: "#fff",
        padding: "90px 8%",
      }}
    >
      <div
        style={{
          textAlign: "center",
          marginBottom: "60px",
        }}
      >
        <h1
          style={{
            fontSize: "50px",
          }}
        >
          Why Choose StudyHub?
        </h1>

        <p
          style={{
            color: "#94a3b8",
            marginTop: "15px",
            fontSize: "18px",
          }}
        >
          Everything engineering students need in one place.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(320px,1fr))",
          gap: "30px",
        }}
      >
        {features.map((feature, index) => (
          <div
            key={index}
            style={{
              background: "#111827",
              borderRadius: "20px",
              padding: "35px",
              border: "1px solid rgba(255,255,255,.08)",
              transition: ".3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                "translateY(-8px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                "translateY(0)";
            }}
          >
            <div
              style={{
                width: "70px",
                height: "70px",
                background: "#2563eb",
                borderRadius: "18px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "28px",
                marginBottom: "25px",
              }}
            >
              {feature.icon}
            </div>

            <h2
              style={{
                marginBottom: "15px",
              }}
            >
              {feature.title}
            </h2>

            <p
              style={{
                color: "#94a3b8",
                lineHeight: "30px",
              }}
            >
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeatureSection;