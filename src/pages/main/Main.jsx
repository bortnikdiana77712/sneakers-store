import { Card, SearchBar } from "../../component";
import { useStore } from "../../context/StoreContext";

export const Main = () => {
  const { loading, searchQuery, filteredItems } =
    useStore();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="main">
      <h1>Sneakers Store</h1>
      <p className="subtitle">Best sneakers store</p>

      <SearchBar />

      <div className="search-empty">
        {filteredItems.length === 0 && searchQuery ? (
          <div className="no-results">
            <h3>No products found for "{searchQuery}"</h3>
            <p>Try a different search term</p>
          </div>
        ) : (
          filteredItems.map((item) => (
            <Card
              key={item.id}
              id={item.id}
              title={item.title}
              price={item.price}
              imageUrl={item.imageUrl}
            />
          ))
        )}
      </div>
    </div>
  );
};
