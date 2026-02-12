import { useStore } from "../../context/StoreContext";
import { FaShoppingBag } from "react-icons/fa";

export const Orders = () => {
  const { orders, loading } = useStore();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="orders-page">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <div className="no-orders">
          <p>No orders yet</p>
          <p>Make your first order!</p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div className="order-title">
                  <FaShoppingBag />
                  <h3>Order #{order.id}</h3>
                </div>
                
                <div className="order-date">{order.date}</div>
              </div>

              <div className="order-items">
                {order.items.map((item, index) => (
                  <div key={index} className="order-item">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="item-image"
                    />

                    <div className="item-info">
                      <div className="item-title">{item.title}</div>
                      
                      <div className="item-details">
                        <span>
                          {item.price} rub. × {item.quantity}
                        </span>
                        <span className="item-total">{item.total} rub.</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-footer">
                <div className="order-total">
                  Total: <strong>{order.total} rub.</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
