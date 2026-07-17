function Input({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  required = false,
  disabled = false,
  fullWidth = true,
}) {
  return (
    <div
      style={{
        width: fullWidth ? "100%" : "auto",
        display: "flex",
        flexDirection: "column",
        gap: "8px",
      }}
    >
      {label && (
        <label
          style={{
            color: "#fff",
            fontSize: "15px",
            fontWeight: "600",
          }}
        >
          {label}
        </label>
      )}

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        style={{
          width: "100%",
          height: "52px",
          padding: "0 18px",
          borderRadius: "12px",
          border: "1px solid rgba(255,255,255,.08)",
          background: "#111827",
          color: "#fff",
          fontSize: "15px",
          transition: ".3s",
        }}
        onFocus={(e) => {
          e.target.style.border = "1px solid #2563eb";
        }}
        onBlur={(e) => {
          e.target.style.border =
            "1px solid rgba(255,255,255,.08)";
        }}
      />
    </div>
  );
}

export default Input;