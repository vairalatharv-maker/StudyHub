import { useState } from "react";
import { FaSearch } from "react-icons/fa";

function SearchBar({ onSearch }) {
  const [keyword, setKeyword] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    if (onSearch) {
      onSearch(keyword);
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      style={{
        width: "100%",
        maxWidth: "700px",
        margin: "30px auto",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          background: "#111827",
          border: "1px solid rgba(255,255,255,.08)",
          borderRadius: "15px",
          overflow: "hidden",
        }}
      >
        <input
          type="text"
          placeholder="Search Notes, Subjects..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          style={{
            flex: 1,
            height: "60px",
            background: "transparent",
            border: "none",
            color: "#fff",
            padding: "0 20px",
            fontSize: "16px",
          }}
        />

        <button
          type="submit"
          style={{
            width: "70px",
            height: "60px",
            background: "#2563eb",
            border: "none",
            color: "#fff",
            cursor: "pointer",
            fontSize: "18px",
          }}
        >
          <FaSearch />
        </button>
      </div>
    </form>
  );
}

export default SearchBar;