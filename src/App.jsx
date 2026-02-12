import { Routes, Route } from "react-router-dom";
import { MainLayout } from "./layout/MainLayout";
import { Favorites, Cart, Main, Orders } from "./pages";
import "./index.css";
import { StoreProvider } from "./context/StoreContext";

function App() {
  return (
    <StoreProvider>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Main />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
        </Route>
      </Routes>
    </StoreProvider>
  );
}

export default App;
