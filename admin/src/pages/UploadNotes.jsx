import { useState } from "react";

function UploadNotes() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    branch: "",
    semester: "",
    subject: "",
    price: "",
    pdf: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("branch", formData.branch);
      data.append("semester", formData.semester);
      data.append("subject", formData.subject);
      data.append("price", formData.price);
      data.append("pdf", formData.pdf);

      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/notes",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: data,
        }
      );

      const result = await response.json();

      if (result.success) {
        alert("✅ Note Uploaded Successfully");

        setFormData({
          title: "",
          description: "",
          branch: "",
          semester: "",
          subject: "",
          price: "",
          pdf: null,
        });
      } else {
        alert(result.message);
      }
    } catch (error) {
      console.log(error);
      alert("❌ Upload Failed");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        padding: "40px",
        color: "#fff",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "auto",
          background: "#111827",
          padding: "40px",
          borderRadius: "20px",
        }}
      >
        <h1
          style={{
            marginBottom: "35px",
          }}
        >
          Upload Premium Notes
        </h1>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "grid",
            gap: "20px",
          }}
        >
          <input
            type="text"
            name="title"
            value={formData.title}
            placeholder="Note Title"
            onChange={handleChange}
            style={inputStyle}
            required
          />

          <textarea
            rows="5"
            name="description"
            value={formData.description}
            placeholder="Description"
            onChange={handleChange}
            style={{
              ...inputStyle,
              padding: "15px",
              resize: "none",
              height: "120px",
            }}
            required
          />

          <select
            name="branch"
            value={formData.branch}
            onChange={handleChange}
            style={inputStyle}
            required
          >
            <option value="">Select Branch</option>
            <option>Information Technology</option>
            <option>Computer Engineering</option>
            <option>AI & DS</option>
            <option>Mechanical</option>
            <option>Civil</option>
          </select>

          <select
            name="semester"
            value={formData.semester}
            onChange={handleChange}
            style={inputStyle}
            required
          >
            <option value="">Select Semester</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
          </select>

          <input
            type="text"
            name="subject"
            value={formData.subject}
            placeholder="Subject"
            onChange={handleChange}
            style={inputStyle}
            required
          />

          <input
            type="number"
            name="price"
            value={formData.price}
            placeholder="Price ₹"
            onChange={handleChange}
            style={inputStyle}
            required
          />

          <input
            type="file"
            name="pdf"
            accept=".pdf"
            onChange={handleChange}
            style={inputStyle}
            required
          />

          <button
            type="submit"
            style={{
              height: "60px",
              background: "#2563eb",
              border: "none",
              borderRadius: "10px",
              color: "#fff",
              fontSize: "18px",
              fontWeight: "700",
              cursor: "pointer",
            }}
          >
            Upload Note
          </button>
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  height: "55px",
  background: "#1e293b",
  border: "none",
  borderRadius: "10px",
  color: "#fff",
  padding: "0 18px",
  fontSize: "16px",
};

export default UploadNotes;