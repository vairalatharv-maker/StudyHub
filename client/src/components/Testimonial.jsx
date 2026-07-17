import {
  FaStar,
  FaQuoteLeft,
} from "react-icons/fa";

function Testimonial() {
  const testimonials = [
    {
      name: "Atharv Vairal",
      college: "SVIT Nashik",
      review:
        "StudyHub helped me prepare for university exams. The handwritten notes are excellent and saved a lot of time.",
    },
    {
      name: "Rahul Patil",
      college: "SPPU",
      review:
        "Premium PDFs are well organized. Previous year papers and assignments are very useful.",
    },
    {
      name: "Sneha Shinde",
      college: "PCCOE Pune",
      review:
        "Best website for engineering students. Instant download and premium quality notes.",
    },
  ];

  return (
    <section
      style={{
        background: "#0f172a",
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
            fontSize: "48px",
          }}
        >
          What Students Say
        </h1>

        <p
          style={{
            color: "#94a3b8",
            marginTop: "15px",
          }}
        >
          Trusted by thousands of engineering students.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))",
          gap: "30px",
        }}
      >
        {testimonials.map((item, index) => (
          <div
            key={index}
            style={{
              background: "#111827",
              padding: "35px",
              borderRadius: "20px",
              border: "1px solid rgba(255,255,255,.08)",
            }}
          >
            <FaQuoteLeft
              style={{
                color: "#2563eb",
                fontSize: "30px",
                marginBottom: "20px",
              }}
            />

            <p
              style={{
                color: "#cbd5e1",
                lineHeight: "30px",
              }}
            >
              {item.review}
            </p>

            <div
              style={{
                display: "flex",
                gap: "5px",
                marginTop: "25px",
              }}
            >
              {[1,2,3,4,5].map((star)=>(
                <FaStar key={star} color="#f59e0b" />
              ))}
            </div>

            <hr
              style={{
                margin: "25px 0",
                borderColor: "#1e293b",
              }}
            />

            <h3>{item.name}</h3>

            <p
              style={{
                color: "#94a3b8",
                marginTop: "8px",
              }}
            >
              {item.college}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonial;