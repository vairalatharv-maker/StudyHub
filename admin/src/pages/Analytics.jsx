import {
  FaUsers,
  FaBook,
  FaRupeeSign,
  FaDownload,
  FaChartLine,
} from "react-icons/fa";

function Analytics() {
  const cards = [
    {
      title: "Total Users",
      value: "2,540",
      icon: <FaUsers />,
      color: "#2563eb",
    },
    {
      title: "Total Notes",
      value: "1,284",
      icon: <FaBook />,
      color: "#22c55e",
    },
    {
      title: "Downloads",
      value: "18,460",
      icon: <FaDownload />,
      color: "#f59e0b",
    },
    {
      title: "Revenue",
      value: "₹2,84,520",
      icon: <FaRupeeSign />,
      color: "#ef4444",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "#fff",
        padding: "40px",
      }}
    >
      <h1
        style={{
          marginBottom: "35px",
        }}
      >
        Analytics
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "25px",
        }}
      >
        {cards.map((card, index) => (
          <div
            key={index}
            style={{
              background: "#111827",
              borderRadius: "18px",
              padding: "30px",
            }}
          >
            <div
              style={{
                width: "70px",
                height: "70px",
                background: card.color,
                borderRadius: "15px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "28px",
              }}
            >
              {card.icon}
            </div>

            <h2
              style={{
                marginTop: "25px",
                fontSize: "34px",
              }}
            >
              {card.value}
            </h2>

            <p
              style={{
                color: "#94a3b8",
                marginTop: "8px",
              }}
            >
              {card.title}
            </p>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: "40px",
          background: "#111827",
          borderRadius: "18px",
          padding: "35px",
        }}
      >
        <h2
          style={{
            marginBottom: "30px",
          }}
        >
          Monthly Performance
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            height: "320px",
          }}
        >
          {[55, 95, 75, 130, 180, 240, 200, 260, 300, 280, 330, 390].map(
            (height, index) => (
              <div
                key={index}
                style={{
                  width: "45px",
                  height: `${height}px`,
                  background:
                    "linear-gradient(to top,#2563eb,#60a5fa)",
                  borderRadius: "10px 10px 0 0",
                }}
              />
            )
          )}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "15px",
            color: "#94a3b8",
          }}
        >
          <span>Jan</span>
          <span>Feb</span>
          <span>Mar</span>
          <span>Apr</span>
          <span>May</span>
          <span>Jun</span>
          <span>Jul</span>
          <span>Aug</span>
          <span>Sep</span>
          <span>Oct</span>
          <span>Nov</span>
          <span>Dec</span>
        </div>
      </div>

      <div
        style={{
          marginTop: "40px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: "25px",
        }}
      >
        <div
          style={{
            background: "#111827",
            borderRadius: "18px",
            padding: "25px",
          }}
        >
          <FaChartLine
            style={{
              color: "#22c55e",
              fontSize: "35px",
            }}
          />

          <h2
            style={{
              marginTop: "20px",
            }}
          >
            +35%
          </h2>

          <p
            style={{
              color: "#94a3b8",
            }}
          >
            Growth Compared to Last Month
          </p>
        </div>

        <div
          style={{
            background: "#111827",
            borderRadius: "18px",
            padding: "25px",
          }}
        >
          <h2>Most Sold Subject</h2>

          <h1
            style={{
              color: "#3b82f6",
              marginTop: "25px",
            }}
          >
            Machine Learning
          </h1>

          <p
            style={{
              color: "#94a3b8",
              marginTop: "10px",
            }}
          >
            642 Downloads
          </p>
        </div>

        <div
          style={{
            background: "#111827",
            borderRadius: "18px",
            padding: "25px",
          }}
        >
          <h2>Top Branch</h2>

          <h1
            style={{
              color: "#3b82f6",
              marginTop: "25px",
            }}
          >
            Information Technology
          </h1>

          <p
            style={{
              color: "#94a3b8",
              marginTop: "10px",
            }}
          >
            41% Active Users
          </p>
        </div>
      </div>
    </div>
  );
}

export default Analytics;