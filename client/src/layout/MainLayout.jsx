import Header from "../components/Header";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen">

      <Header />

      <main className="flex-grow max-w-6xl mx-auto w-full p-4">
        <Outlet />
      </main>

      <Footer />

    </div>
  );
}

export default MainLayout;