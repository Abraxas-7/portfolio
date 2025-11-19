import { Outlet } from "react-router-dom";

import Header from "../partials/Header";
import Footer from "../partials/Footer";

import header from "../data/header";
import useLang from "../hook/useLang";
import useTheme from "../hook/useTheme";

export default function DefaultLayout() {
  const { lang, setLang } = useLang();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-(--color-bg) text-(--color-text) transition-colors duration-500">
      <Header
        lang={lang}
        setLang={setLang}
        theme={theme}
        toggleTheme={toggleTheme}
        data={header}
      />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
