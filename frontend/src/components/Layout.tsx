import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useEffect, useState } from "react";

export type Session = {
  name: string | null | undefined;
  setName: (name: string) => void;
};

export default function Layout() {
  const { pathname } = useLocation();
  const [name, setName] = useState<string | null | undefined>();
  useEffect(() => {
    let active = true;
    fetch("/api/me")
      .then(async response => response.ok ? (await response.json()).prenom : null)
      .catch(() => null)
      .then(value => {
        if (active) setName(previous => previous === undefined ? value : previous);
      });
    return () => { active = false; };
  }, []);
  return (
    <>
      <Navbar name={name} onLogout={() => setName(null)} />
      <main className={pathname === "/" || pathname === "/dashboard" ? "min-h-[80vh]" : "mx-auto min-h-[80vh] max-w-6xl px-10"}>
        <Outlet context={{ name, setName } satisfies Session} />
      </main>
      <Footer />
    </>
  );
}
