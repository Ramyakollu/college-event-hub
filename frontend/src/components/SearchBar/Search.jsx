import "./Search.css";

function SearchBar() {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search by title, description, or venue..."
      />
    </div>
  );
}

export default SearchBar;