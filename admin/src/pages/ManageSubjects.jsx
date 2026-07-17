import { useState } from "react";
import {
  FaBook,
  FaPlus,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

function ManageSubjects() {
  const [subjects] = useState([
    {
      id: 1,
      code: "DSA",
      name: "Data Structures & Algorithms",
      semester: 3,
      branch: "IT",
    },
    {
      id: 2,
      code: "DBMS",
      name: "Database Management System",
      semester: 4,
      branch: "IT",
    },
    {
      id: 3,
      code: "ML",
      name: "Machine Learning",
      semester: 6,
      branch: "IT",
    },
    {
      id: 4,
      code: "WAD",
      name: "Web Application Development",
      semester: 6,
      branch: "IT",
    },
  ]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "#fff",
        padding: "40px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <h1>Manage Subjects</h1>

        <button
          style={{
            background: "#2563eb",
            color: "#fff",
            border: "none",
            padding: "12px 22px",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "700",
          }}
        >
          <FaPlus style={{ marginRight: "10px" }} />
          Add Subject
        </button>
      </div>

      <div
        style={{
          background: "#111827",
          borderRadius: "15px",
          overflow: "hidden",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr
              style={{
                background: "#1e293b",
              }}
            >
              <th style={th}>Code</th>
              <th style={th}>Subject</th>
              <th style={th}>Semester</th>
              <th style={th}>Branch</th>
              <th style={th}>Action</th>
            </tr>
          </thead>

          <tbody>
            {subjects.map((subject) => (
              <tr
                key={subject.id}
                style={{
                  borderBottom:
                    "1px solid rgba(255,255,255,.08)",
                }}
              >
                <td style={td}>
                  <FaBook
                    color="#3b82f6"
                    style={{ marginRight: "10px" }}
                  />
                  {subject.code}
                </td>

                <td style={td}>{subject.name}</td>

                <td style={td}>{subject.semester}</td>

                <td style={td}>{subject.branch}</td>

                <td style={td}>
                  <button
                    style={{
                      background: "#2563eb",
                      border: "none",
                      color: "#fff",
                      padding: "10px",
                      borderRadius: "8px",
                      marginRight: "10px",
                      cursor: "pointer",
                    }}
                  >
                    <FaEdit />
                  </button>

                  <button
                    style={{
                      background: "#dc2626",
                      border: "none",
                      color: "#fff",
                      padding: "10px",
                      borderRadius: "8px",
                      cursor: "pointer",
                    }}
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const th = {
  padding: "18px",
  textAlign: "left",
};

const td = {
  padding: "18px",
};

export default ManageSubjects;