function Button({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  onClick,
  disabled = false,
  fullWidth = false,
}) {
  const variants = {
    primary: {
      background: "#2563eb",
      color: "#fff",
    },
    secondary: {
      background: "#111827",
      color: "#fff",
      border: "1px solid #2563eb",
    },
    success: {
      background: "#16a34a",
      color: "#fff",
    },
    danger: {
      background: "#dc2626",
      color: "#fff",
    },
    warning: {
      background: "#f59e0b",
      color: "#fff",
    },
  };

  const sizes = {
    sm: {
      height: "40px",
      padding: "0 18px",
      fontSize: "14px",
    },
    md: {
      height: "50px",
      padding: "0 24px",
      fontSize: "16px",
    },
    lg: {
      height: "58px",
      padding: "0 32px",
      fontSize: "18px",
    },
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      style={{
        ...variants[variant],
        ...sizes[size],
        width: fullWidth ? "100%" : "auto",
        border: "none",
        borderRadius: "12px",
        cursor: disabled ? "not-allowed" : "pointer",
        fontWeight: "700",
        transition: ".3s",
        opacity: disabled ? 0.6 : 1,
      }}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.currentTarget.style.transform = "translateY(-2px)";
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {children}
    </button>
  );
}

export default Button;