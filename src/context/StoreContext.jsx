import { useContext, useEffect } from "react";
import {
  useCart,
  useFavorites,
  useOrders,
  useSearch,
  useItems,
} from "../hooks";
import { StoreContext } from "./context";
import { API_URLS } from "../constants";

export const StoreProvider = ({ children }) => {
  const { items, setItems, loading, error } = useItems();

  const {
    cart,
    setCart,
    addToCart,
    removeFromCart,
    updateQuantity,
    increaseQuantity,
    decreaseQuantity,
    cartTotal,
    totalItemsCount,
  } = useCart();

  const { favorites, setFavorites, toggleFavorite, isFavorite } =
    useFavorites();

  const { orders, setOrders, placeOrder, orderComplete } = useOrders();

  const { searchQuery, handleSearchQuery, clearSearchQuery, filteredItems } =
    useSearch(items);

  useEffect(() => {
    const fetchAdditionalData = async () => {
      try {
        const [cartRes, favoritesRes, ordersRes] = await Promise.all([
          fetch(API_URLS.cart),
          fetch(API_URLS.favorites),
          fetch(API_URLS.orders),
        ]);

        if (cartRes.ok) {
          const cartData = await cartRes.json();
          const formattedCart = Array.isArray(cartData)
            ? cartData.map((item) => ({
                ...item,
                id: item.id,
                originalId: item.itemId || item.id,
              }))
            : [];
          setCart(formattedCart);
        }

        if (favoritesRes.ok) {
          const favoritesData = await favoritesRes.json();
          setFavorites(Array.isArray(favoritesData) ? favoritesData : []);
        }

        if (ordersRes.ok) {
          const ordersData = await ordersRes.json();
          const sortedOrders = Array.isArray(ordersData)
            ? ordersData.sort((a, b) => b.id - a.id)
            : [];
          setOrders(sortedOrders);
        }
      } catch (err) {
        console.error("Error loading additional data:", err);
      }
    };

    if (!loading) {
      fetchAdditionalData();
    }
  }, [loading, setCart, setFavorites, setOrders]);

  const handlePlaceOrder = () => {
    placeOrder(cart, cartTotal);
  };

  const value = {
    items,
    loading,
    error,

    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    increaseQuantity,
    decreaseQuantity,
    cartTotal,
    totalItemsCount,

    favorites,
    toggleFavorite,
    isFavorite,

    orders,
    placeOrder: handlePlaceOrder,
    orderComplete,

    searchQuery,
    handleSearchQuery,
    clearSearchQuery,
    filteredItems,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within StoreProvider");
  }
  return context;
};
