import { useState, useCallback, useMemo } from "react";

export const useSearch = (items = []) => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchQuery = useCallback((query) => {
    setSearchQuery(query.toLowerCase());
  }, []);

  const clearSearchQuery = useCallback(() => {
    setSearchQuery("");
  }, []);

  const filteredItems = useMemo(() => {
    return searchQuery
      ? items.filter((item) => item.title.toLowerCase().includes(searchQuery))
      : items;
  }, [items, searchQuery]);

  return {
    searchQuery,
    handleSearchQuery,
    clearSearchQuery,
    filteredItems,
  };
};
