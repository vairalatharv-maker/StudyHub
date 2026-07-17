import { useState } from "react";
import {
  FaTrash,
  FaUserGraduate,
  FaSearch,
} from "react-icons/fa";

function ManageUsers() {
  const [users] = useState([
    {
      id: 1,
      name: "Atharv Vairal",
      email: "atharv@email.com",
      branch: "Information Technology",
      semester: 7,
      premium: true,
    },
    {
      id: 2,
      name: "Rahul Patil",
      email: "rahul@email.com",
      branch: "Computer Engineering",
      semester: 5,
      premium: false,
    },
    {
      id: 3,
      name: "Sneha Shinde",
      email: "sneha@email.com",
      branch: "AI & DS",
      semester: 6,
      premium: true,
    },
  ]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        padding: "40px",
        color: "#fff",
      }}
    >
      <h1
        style={{
          marginBottom: "30px",
        }}
      >
        Manage Users
      </h1>

      <div
        style={{
          background: "#111827",
          padding: "20px",
          borderRadius: "15px",
          marginBottom: "25px",
          display: "flex",
          alignItems: "center",
          gap: "15px",
        }}
      >
        <FaSearch color="#3b82f6" />

        <input
          type="text"
          placeholder="Search User..."
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            outline: "none",
            color: "#fff",
            fontSize: "16px",
          }}
        />
      </div>

      <div
        style={{
          overflowX: "auto",
          background: "#111827",
          borderRadius: "15px",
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
              <th style={th}>Student</th>
              <th style={th}>Email</th>
              <th style={th}>Branch</th>
              <th style={th}>Semester</th>
              <th style={th}>Premium</th>
              <th style={th}>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                style={{
                  borderBottom:
                    "1px solid rgba(255,255,255,.08)",
                }}
              >
                <td style={td}>
                  <FaUserGraduate
                    style={{
                      marginRight: "10px",
                      color: "#3b82f6",
                    }}
                  />
                  {user.name}
                </td>

                <td style={td}>{user.email}</td>

                <td style={td}>{user.branch}</td>

                <td style={td}>{user.semester}</td>

                <td style={td}>
                  {user.premium ? "Premium" : "Free"}
                </td>

                <td style={td}>
                  <button
                    style={{
                      background: "#dc2626",
                      color: "#fff",
                      border: "none",
                      padding: "10px 15px",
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

export default ManageUsers;