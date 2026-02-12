import { Card } from "../../component";
import { useStore } from "../../context/StoreContext";

export const Favorites = () => {
  const { favorites } = useStore();

  return (
    <div className="favorites-page">
      <h1>Favorites</h1>

      {favorites.length === 0 ? (
        <div className="favorites-empty">
          <p>There are no selected products</p>
          <p>Add products by clicking on the heart </p>
        </div>
      ) : (
        <div className="cards">
          {favorites.map((item) => (
            <Card
              key={item.id}
              id={item.id}
              title={item.title}
              price={item.price}
              imageUrl={item.imageUrl}
            />
          ))}
        </div>
      )}
    </div>
  );
};
