import { useState, useCallback } from "react";
import { API_URLS } from "../constants";

export const useOrders = (initialOrders = []) => {
  const [orders, setOrders] = useState(initialOrders);
  const [orderComplete, setOrderComplete] = useState(false);

  const placeOrder = useCallback(async (cart, cartTotal) => {
    if (cart.length === 0) return;

    const newOrder = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      items: cart.map((item) => ({
        title: item.title,
        price: item.price,
        quantity: item.quantity,
        imageUrl: item.imageUrl,
        total: item.price * item.quantity,
      })),
      total: cartTotal,
    };

    try {
      const response = await fetch(API_URLS.orders, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newOrder),
      });

      if (response.ok) {
        const savedOrder = await response.json();
        setOrders((prev) => [savedOrder, ...prev]);

        await fetch(API_URLS.cart, {
          method: "DELETE",
        });

        setOrderComplete(true);
        setTimeout(() => {
          setOrderComplete(false);
        }, 3000);

        return savedOrder;
      }
    } catch (err) {
      console.error("Error saving order:", err);
    }
  }, []);

  return {
    orders,
    setOrders,
    placeOrder,
    orderComplete,
    setOrderComplete,
  };
};
