import { useState } from "react";
import {
  FaCodeBranch,
  FaPlus,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

function ManageBranches() {
  const [branches] = useState([
    {
      id: 1,
      code: "IT",
      name: "Information Technology",
      semesters: 8,
      notes: 540,
    },
    {
      id: 2,
      code: "COMP",
      name: "Computer Engineering",
      semesters: 8,
      notes: 620,
    },
    {
      id: 3,
      code: "AI&DS",
      name: "Artificial Intelligence & Data Science",
      semesters: 8,
      notes: 340,
    },
    {
      id: 4,
      code: "MECH",
      name: "Mechanical Engineering",
      semesters: 8,
      notes: 270,
    },
    {
      id: 5,
      code: "CIVIL",
      name: "Civil Engineering",
      semesters: 8,
      notes: 190,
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
        <h1>Manage Branches</h1>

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
          Add Branch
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
              <th style={th}>Branch</th>
              <th style={th}>Semesters</th>
              <th style={th}>Notes</th>
              <th style={th}>Action</th>
            </tr>
          </thead>

          <tbody>
            {branches.map((branch) => (
              <tr
                key={branch.id}
                style={{
                  borderBottom:
                    "1px solid rgba(255,255,255,.08)",
                }}
              >
                <td style={td}>
                  <FaCodeBranch
                    color="#3b82f6"
                    style={{ marginRight: "10px" }}
                  />
                  {branch.code}
                </td>

                <td style={td}>{branch.name}</td>

                <td style={td}>{branch.semesters}</td>

                <td style={td}>{branch.notes}</td>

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

export default ManageBranches;