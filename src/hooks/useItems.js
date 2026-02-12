import { useState, useEffect } from "react";
import { API_URLS } from "../constants";

export const useItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch(API_URLS.items);
        if (!response.ok) throw new Error(`Items error: ${response.status}`);
        const data = await response.json();
        setItems(data);
      } catch (err) {
        console.error("Error loading items:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  return {
    items,
    setItems,
    loading,
    error,
  };
};
