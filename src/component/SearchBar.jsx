import { useStore } from "../context/StoreContext";
import { FaSearch, FaTimes } from "react-icons/fa";

export const SearchBar = () => {
  const { searchQuery, handleSearchQuery, clearSearchQuery } = useStore();

  const handleChange = (e) => {
    handleSearchQuery(e.target.value);
  };

  const handleClear = () => {
    clearSearchQuery();
  };

  return (
    <div className="search-container">
      <div className="search-input-wrapper">
        <FaSearch className="search-icon" />
        <input
          type="text"
          className="search-input"
          placeholder="Search sneakers"
          value={searchQuery}
          onChange={handleChange}
        />
        {searchQuery && (
          <button
            type="button"
            className="clear-search-button"
            onClick={handleClear}
          >
            <FaTimes />
          </button>
        )}
      </div>
    </div>
  );
};
