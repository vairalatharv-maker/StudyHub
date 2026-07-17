function Loader() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: "25px",
      }}
    >
      <div
        style={{
          width: "80px",
          height: "80px",
          border: "8px solid rgba(255,255,255,.15)",
          borderTop: "8px solid #2563eb",
          borderRadius: "50%",
          animation: "spin 1s linear infinite",
        }}
      />

      <h2
        style={{
          color: "#fff",
          letterSpacing: "1px",
        }}
      >
        Loading StudyHub...
      </h2>

      <style>
        {`
          @keyframes spin{
            0%{
              transform:rotate(0deg);
            }
            100%{
              transform:rotate(360deg);
            }
          }
        `}
      </style>
    </div>
  );
}

export default Loader;