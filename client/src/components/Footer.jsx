import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer
      style={{
        background: "#020617",
        color: "#fff",
        padding: "70px 8%",
        marginTop: "80px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1.5fr",
          gap: "50px",
        }}
      >
        <div>
          <h1
            style={{
              color: "#2563eb",
              marginBottom: "20px",
            }}
          >
            StudyHub
          </h1>

          <p
            style={{
              color: "#94a3b8",
              lineHeight: "30px",
            }}
          >
            Premium Engineering Notes Platform for SPPU students.
            Buy premium notes, previous year papers,
            handwritten notes and assignments instantly.
          </p>

          <div
            style={{
              display: "flex",
              gap: "18px",
              marginTop: "30px",
              fontSize: "22px",
            }}
          >
            <FaFacebook style={{ cursor: "pointer" }} />
            <FaInstagram style={{ cursor: "pointer" }} />
            <FaLinkedin style={{ cursor: "pointer" }} />
            <FaGithub style={{ cursor: "pointer" }} />
          </div>
        </div>

        <div>
          <h2
            style={{
              marginBottom: "20px",
            }}
          >
            Quick Links
          </h2>

          <div
            style={{
              display: "grid",
              gap: "15px",
            }}
          >
            <Link to="/" style={link}>
              Home
            </Link>

            <Link to="/branch" style={link}>
              Branches
            </Link>

            <Link to="/premium" style={link}>
              Premium
            </Link>

            <Link to="/contact" style={link}>
              Contact
            </Link>
          </div>
        </div>

        <div>
          <h2
            style={{
              marginBottom: "20px",
            }}
          >
            Categories
          </h2>

          <div
            style={{
              display: "grid",
              gap: "15px",
            }}
          >
            <p style={text}>Notes</p>
            <p style={text}>PYQs</p>
            <p style={text}>Assignments</p>
            <p style={text}>Practical Files</p>
            <p style={text}>Lab Manuals</p>
          </div>
        </div>

        <div>
          <h2
            style={{
              marginBottom: "20px",
            }}
          >
            Contact
          </h2>

          <div
            style={{
              display: "grid",
              gap: "18px",
            }}
          >
            <p style={text}>
              <FaEnvelope /> support@studyhub.in
            </p>

            <p style={text}>
              <FaPhone /> +91 9876543210
            </p>

            <p style={text}>
              <FaMapMarkerAlt /> Pune, Maharashtra
            </p>
          </div>
        </div>
      </div>

      <hr
        style={{
          margin: "45px 0",
          borderColor: "#1e293b",
        }}
      />

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        <p
          style={{
            color: "#94a3b8",
          }}
        >
          © 2026 StudyHub. All Rights Reserved.
        </p>

        <div
          style={{
            display: "flex",
            gap: "25px",
          }}
        >
          <span style={text}>Privacy Policy</span>
          <span style={text}>Terms & Conditions</span>
          <span style={text}>Refund Policy</span>
        </div>
      </div>
    </footer>
  );
}

const link = {
  color: "#94a3b8",
  textDecoration: "none",
};

const text = {
  color: "#94a3b8",
};

export default Footer;