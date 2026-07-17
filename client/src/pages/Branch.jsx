import { useNavigate } from "react-router-dom";

function Branch() {
  const navigate = useNavigate();

  const branches = [
    {
      id: 1,
      name: "Computer Engineering",
      code: "COMP",
      image:
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=900",
    },
    {
      id: 2,
      name: "Information Technology",
      code: "IT",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
    },
    {
      id: 3,
      name: "Artificial Intelligence & Data Science",
      code: "AI & DS",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900",
    },
    {
      id: 4,
      name: "Mechanical Engineering",
      code: "MECH",
      image:
        "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=900",
    },
    {
      id: 5,
      name: "Civil Engineering",
      code: "CIVIL",
      image:
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900",
    },
    {
      id: 6,
      name: "Electrical Engineering",
      code: "EE",
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        padding: "50px",
        color: "#fff",
      }}
    >
      <h1
        style={{
          fontSize: "45px",
          marginBottom: "10px",
        }}
      >
        Engineering Branches
      </h1>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: "40px",
        }}
      >
        Select your branch to explore semesters and study material.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
          gap: "30px",
        }}
      >
        {branches.map((branch) => (
          <div
            key={branch.id}
            onClick={() => navigate(`/semester/${branch.id}`)}
            style={{
              background: "#111827",
              borderRadius: "20px",
              overflow: "hidden",
              cursor: "pointer",
              border: "1px solid rgba(255,255,255,.08)",
              transition: ".35s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow =
                "0 20px 45px rgba(37,99,235,.25)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0px)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <img
              src={branch.image}
              alt={branch.name}
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
              }}
            />

            <div style={{ padding: "25px" }}>
              <h2
                style={{
                  marginBottom: "10px",
                }}
              >
                {branch.name}
              </h2>

              <p
                style={{
                  color: "#94a3b8",
                }}
              >
                {branch.code}
              </p>

              <button
                style={{
                  marginTop: "25px",
                  width: "100%",
                  height: "50px",
                  border: "none",
                  borderRadius: "10px",
                  background: "#2563eb",
                  color: "#fff",
                  fontWeight: "700",
                  cursor: "pointer",
                }}
              >
                Explore
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Branch;