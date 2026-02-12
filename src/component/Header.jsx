import { FaHome, FaHeart, FaInfoCircle, FaShoppingCart, FaStore } from "react-icons/fa";
import { Link, NavLink } from "react-router";
import { useStore } from "../context/StoreContext";

export const Header = () => {
  const { cart } = useStore();
  
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const nav = [
    { id: 1, to: "/", name: "Main", icon: <FaHome /> },
    { id: 2, to: "/favorites", name: "Favorites", icon: <FaHeart /> },
    {
      id: 3,
      to: "/cart",
      name: `Cart (${cartTotal} rub.)`,
      icon: <FaShoppingCart />,
    },
    { id: 4, to: "/orders", name: "My Orders", icon: <FaInfoCircle /> }
  ];

  return (
    <header>
      <div className="logo">
        <FaStore />
        <Link to="/">Sneakers Store</Link>
      </div>

      <nav>
        {nav.map((nav) => (
          <NavLink
            key={nav.id}
            to={nav.to}
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            {nav.icon}
            <span>{nav.name}</span>
          </NavLink>
        ))}
      </nav>
    </header>
  );
};
