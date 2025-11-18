import { Outlet } from "react-router-dom";

import Header from "../partials/Header";
import Footer from "../partials/Footer";

import header from "../data/header";
import useLang from "../hook/useLang";

export default function DefaultLayout() {
  const { lang, setLang } = useLang();

  return (
    <div className="min-h-screen bg-(--color-bg) text-(--color-text) transition">
      <Header lang={lang} setLang={setLang} data={header} />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
