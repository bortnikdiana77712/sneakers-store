import { useStore } from "../../context/StoreContext";
import { FaTrash, FaPlus, FaMinus } from "react-icons/fa";

export const Cart = () => {
  const {
    cart,
    removeFromCart,
    cartTotal,
    placeOrder,
    orderComplete,
    increaseQuantity,
    decreaseQuantity,
    totalItemsCount,
  } = useStore();

  if (orderComplete) {
    return (
      <div className="cart-page">
        <div className="order-success">
          <h2>Order successfully placed!</h2>
          <p>
            Thank you for your purchase. Our manager will contact you shortly.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>
        Cart
        {cart.length > 0 && (
          <span className="cart-count"> ({totalItemsCount} items)</span>
        )}
        {cart.length > 0 && (
          <span className="cart-total-header"> - {cartTotal} rub.</span>
        )}
      </h1>

      {cart.length === 0 ? (
        <div className="cart-empty">
          <p>The shopping cart is empty</p>
          <p>Add products from the catalog</p>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="cart-item-image"
                />

                <div className="main-card">
                  <h3>{item.title}</h3>
                  <div className="cart-item-info">
                    <p className="cart-item-price">{item.price} rub.</p>

                    <div className="quantity-controls">
                      <button
                        className="quantity-btn minus-btn"
                        onClick={() => decreaseQuantity(item.id)}
                      >
                        <FaMinus />
                      </button>

                      <span className="quantity-display">{item.quantity}</span>

                      <button
                        className="quantity-btn plus-btn"
                        onClick={() => increaseQuantity(item.id)}
                      >
                        <FaPlus />
                      </button>
                    </div>

                    <button
                      className="cart-item-remove"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="cart-total">
              <span>Total: </span>
              <strong>{cartTotal} rub.</strong>
            </div>
            <button className="place-order-button" onClick={placeOrder}>
              Place an order
            </button>
          </div>
        </>
      )}
    </div>
  );
};
