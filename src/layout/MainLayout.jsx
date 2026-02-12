import { Outlet } from "react-router-dom";
import { Footer, Header } from "../component";

export const MainLayout = () => {
  return (
    <div className="layout">
      <Header />
      
      <main>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};
