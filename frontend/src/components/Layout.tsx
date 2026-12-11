import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-[80vh] max-w-6xl px-10">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}