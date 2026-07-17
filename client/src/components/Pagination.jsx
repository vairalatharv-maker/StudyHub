import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}) {
  const pages = [];

  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "12px",
        margin: "50px 0",
      }}
    >
      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        style={button}
      >
        <FaChevronLeft />
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          style={{
            ...button,
            background:
              currentPage === page
                ? "#2563eb"
                : "#111827",
          }}
        >
          {page}
        </button>
      ))}

      <button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        style={button}
      >
        <FaChevronRight />
      </button>
    </div>
  );
}

const button = {
  width: "45px",
  height: "45px",
  border: "none",
  borderRadius: "10px",
  background: "#111827",
  color: "#fff",
  cursor: "pointer",
  fontWeight: "700",
};

export default Pagination;