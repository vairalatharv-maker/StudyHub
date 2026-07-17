import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  FaBookOpen,
  FaUsers,
  FaUniversity,
  FaAward,
  FaBullseye,
  FaRocket,
} from "react-icons/fa";

function About() {
  const stats = [
    { icon: <FaUsers />, value: "25K+", title: "Students" },
    { icon: <FaBookOpen />, value: "10K+", title: "Premium Notes" },
    { icon: <FaUniversity />, value: "150+", title: "Colleges" },
    { icon: <FaAward />, value: "4.9★", title: "Rating" },
  ];

  return (
    <>
      <Navbar />

      <div
        style={{
          minHeight: "100vh",
          background: "#0f172a",
          color: "#fff",
        }}
      >
        <section
          style={{
            padding: "90px 8%",
            textAlign: "center",
          }}
        >
          <h1
            style={{
              fontSize: "60px",
              marginBottom: "20px",
            }}
          >
            About <span style={{ color: "#2563eb" }}>StudyHub</span>
          </h1>

          <p
            style={{
              maxWidth: "900px",
              margin: "auto",
              color: "#94a3b8",
              fontSize: "20px",
              lineHeight: "35px",
            }}
          >
            StudyHub is a premium platform specially designed for
            engineering students. Get high-quality handwritten notes,
            previous year question papers, assignments, practical files
            and premium study resources in one place.
          </p>
        </section>

        <section
          style={{
            padding: "0 8% 80px",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(250px,1fr))",
              gap: "25px",
            }}
          >
            {stats.map((item, index) => (
              <div
                key={index}
                style={{
                  background: "#111827",
                  borderRadius: "18px",
                  padding: "35px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontSize: "40px",
                    color: "#2563eb",
                    marginBottom: "20px",
                  }}
                >
                  {item.icon}
                </div>

                <h2
                  style={{
                    fontSize: "40px",
                  }}
                >
                  {item.value}
                </h2>

                <p
                  style={{
                    color: "#94a3b8",
                    marginTop: "10px",
                  }}
                >
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          style={{
            padding: "0 8% 80px",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(350px,1fr))",
            gap: "30px",
          }}
        >
          <div
            style={{
              background: "#111827",
              padding: "35px",
              borderRadius: "18px",
            }}
          >
            <FaBullseye
              style={{
                fontSize: "40px",
                color: "#2563eb",
                marginBottom: "20px",
              }}
            />

            <h2>Our Mission</h2>

            <p
              style={{
                color: "#94a3b8",
                marginTop: "20px",
                lineHeight: "30px",
              }}
            >
              Our mission is to make premium engineering study material
              easily accessible and affordable for every student.
            </p>
          </div>

          <div
            style={{
              background: "#111827",
              padding: "35px",
              borderRadius: "18px",
            }}
          >
            <FaRocket
              style={{
                fontSize: "40px",
                color: "#2563eb",
                marginBottom: "20px",
              }}
            />

            <h2>Our Vision</h2>

            <p
              style={{
                color: "#94a3b8",
                marginTop: "20px",
                lineHeight: "30px",
              }}
            >
              To become India's largest engineering learning platform
              with premium notes, AI-powered learning and smart study
              tools.
            </p>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}

export default About;