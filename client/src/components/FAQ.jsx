import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

function FAQ() {
  const faqs = [
    {
      question: "How do I download purchased notes?",
      answer:
        "After successful payment, the PDF becomes instantly available in your dashboard for download.",
    },
    {
      question: "Is the payment secure?",
      answer:
        "Yes. StudyHub uses Razorpay payment gateway with secure encrypted transactions.",
    },
    {
      question: "Can I access notes forever?",
      answer:
        "Yes. Premium notes come with lifetime access once purchased.",
    },
    {
      question: "Which universities are supported?",
      answer:
        "Currently StudyHub focuses on SPPU and will support more universities soon.",
    },
    {
      question: "Can I preview PDFs before buying?",
      answer:
        "Yes. Every premium note includes a preview before purchase.",
    },
  ];

  const [active, setActive] = useState(null);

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
          Frequently Asked Questions
        </h1>

        <p
          style={{
            color: "#94a3b8",
            marginTop: "15px",
          }}
        >
          Everything you need to know about StudyHub.
        </p>
      </div>

      <div
        style={{
          maxWidth: "900px",
          margin: "auto",
        }}
      >
        {faqs.map((faq, index) => (
          <div
            key={index}
            style={{
              background: "#111827",
              marginBottom: "20px",
              borderRadius: "15px",
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,.08)",
            }}
          >
            <button
              onClick={() =>
                setActive(active === index ? null : index)
              }
              style={{
                width: "100%",
                background: "transparent",
                border: "none",
                color: "#fff",
                padding: "22px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                cursor: "pointer",
                fontSize: "18px",
                fontWeight: "600",
              }}
            >
              {faq.question}

              {active === index ? (
                <FaChevronUp />
              ) : (
                <FaChevronDown />
              )}
            </button>

            {active === index && (
              <div
                style={{
                  padding: "0 22px 22px",
                  color: "#94a3b8",
                  lineHeight: "30px",
                }}
              >
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;