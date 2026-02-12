import { useState, useCallback, useMemo } from "react";

export const useCart = (initialCart = []) => {
  const [cart, setCart] = useState(initialCart);

  const addToCart = useCallback((item) => {
    setCart((prev) => {
      const existingItem = prev.find(
        (cartItem) => cartItem.originalId === item.id,
      );

      if (existingItem) {
        return prev.map((cartItem) =>
          cartItem.originalId === item.id
            ? { ...cartItem, quantity: (cartItem.quantity || 1) + 1 }
            : cartItem,
        );
      } else {
        const tempId = `temp-${Date.now()}-${Math.random()}`;
        return [
          ...prev,
          {
            ...item,
            quantity: 1,
            originalId: item.id,
            id: tempId,
          },
        ];
      }
    });
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const updateQuantity = useCallback((id, newQuantity) => {
    if (newQuantity < 1) {
      setCart((prev) => prev.filter((item) => item.id !== id));
      return;
    }

    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item,
      ),
    );
  }, []);

  const increaseQuantity = useCallback((id) => {
    setCart((prev) => {
      const item = prev.find((item) => item.id === id);
      const currentQuantity = item ? item.quantity : 1;
      return prev.map((item) =>
        item.id === id ? { ...item, quantity: currentQuantity + 1 } : item,
      );
    });
  }, []);

  const decreaseQuantity = useCallback((id) => {
    setCart((prev) => {
      const item = prev.find((item) => item.id === id);
      const currentQuantity = item ? item.quantity : 1;

      if (currentQuantity <= 1) {
        return prev.filter((item) => item.id !== id);
      }

      return prev.map((item) =>
        item.id === id ? { ...item, quantity: currentQuantity - 1 } : item,
      );
    });
  }, []);

  const cartTotal = useMemo(
    () =>
      cart.reduce(
        (total, item) => total + item.price * (item.quantity || 1),
        0,
      ),
    [cart],
  );

  const totalItemsCount = useMemo(
    () => cart.reduce((total, item) => total + (item.quantity || 1), 0),
    [cart],
  );

  return {
    cart,
    setCart,
    addToCart,
    removeFromCart,
    updateQuantity,
    increaseQuantity,
    decreaseQuantity,
    cartTotal,
    totalItemsCount,
  };
};
