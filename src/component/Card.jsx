import { useStore } from "../context/StoreContext";
import { FaHeart, FaRegHeart } from "react-icons/fa";

export const Card = ({ id, title, price, imageUrl }) => {
  const { addToCart, toggleFavorite, isFavorite } = useStore();
  const favorite = isFavorite(id);

  const handleAddToCart = () => {
    addToCart({ id, title, price, imageUrl });
  };

  const handleToggleFavorite = () => {
    toggleFavorite({ id, title, price, imageUrl });
  };

  return (
    <div className="card">
      <div className="card-header">
        <button
          className={`favorite-button ${favorite ? "active" : ""}`}
          onClick={handleToggleFavorite}
        >
          {favorite ? <FaHeart /> : <FaRegHeart />}
        </button>
      </div>
      <img className="card-img" src={imageUrl} alt={title} />

      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-price">
          Price: <strong>{price} rub.</strong>
        </p>
        <button className="card-add-button" onClick={handleAddToCart}>
          +
        </button>
      </div>
    </div>
  );
};
