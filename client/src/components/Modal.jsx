import { FaTimes } from "react-icons/fa";

function Modal({
  isOpen,
  onClose,
  title,
  children,
  width = "500px",
}) {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,.65)",
        backdropFilter: "blur(6px)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
        padding: "20px",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: width,
          background: "#111827",
          borderRadius: "18px",
          border: "1px solid rgba(255,255,255,.08)",
          overflow: "hidden",
          animation: "popup .25s ease",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px 25px",
            borderBottom: "1px solid rgba(255,255,255,.08)",
          }}
        >
          <h2
            style={{
              color: "#fff",
              margin: 0,
            }}
          >
            {title}
          </h2>

          <button
            onClick={onClose}
            style={{
              background: "transparent",
              border: "none",
              color: "#fff",
              cursor: "pointer",
              fontSize: "18px",
            }}
          >
            <FaTimes />
          </button>
        </div>

        <div
          style={{
            padding: "25px",
            color: "#fff",
          }}
        >
          {children}
        </div>
      </div>

      <style>
        {`
        @keyframes popup{
          from{
            opacity:0;
            transform:scale(.9);
          }
          to{
            opacity:1;
            transform:scale(1);
          }
        }
        `}
      </style>
    </div>
  );
}

export default Modal;