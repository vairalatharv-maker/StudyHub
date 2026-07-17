import { FaCrown } from "react-icons/fa";

function PremiumBadge({
  text = "Premium",
  color = "#f59e0b",
  background = "#1e293b",
}) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        background,
        color,
        padding: "8px 16px",
        borderRadius: "30px",
        fontSize: "14px",
        fontWeight: "700",
        border: `1px solid ${color}`,
        userSelect: "none",
      }}
    >
      <FaCrown />
      {text}
    </div>
  );
}

export default PremiumBadge;