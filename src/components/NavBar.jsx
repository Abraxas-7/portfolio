import { useState } from "react";

import useTheme from "../hook/useTheme";

import GlassSurface from "../components/ui/GlassSurface/GlassSurface";

import FlagIT from "../components/ui/flags/FlagIT";
import FlagEN from "../components/ui/flags/FlagEN";

import SunIcon from "./ui/icons/SunIcon";
import MoonIcon from "./ui/icons/MoonIcon";

import styles from "../styles/components/NavBar.module.scss";

export default function NavBar({ lang, setLang, items }) {
  const [active, setActive] = useState("#home");
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="container mx-auto py-8">
      <GlassSurface width="100%">
        <div className="flex items-center justify-between px-6 py-3 w-full">
          {/* LEFT → Navigation */}
          <nav>
            <ul className="flex items-center gap-6">
              {items.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.link}
                    onClick={() => setActive(item.link)}
                    className={`${styles.navLink} ${
                      active === item.link ? styles.activeLink : ""
                    }`}
                  >
                    {item.label[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* RIGHT → Settings */}
          <div className="flex items-center gap-6">
            {/* Language Switch */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setLang("it")}
                className="focus:outline-none"
              >
                <FlagIT active={lang === "it"} />
              </button>

              <button
                onClick={() => setLang("en")}
                className="focus:outline-none"
              >
                <FlagEN active={lang === "en"} />
              </button>
            </div>

            {/* Theme Switch */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-white/10 transition"
            >
              {theme === "dark" ? <MoonIcon active /> : <SunIcon active />}
            </button>
          </div>
        </div>
      </GlassSurface>
    </div>
  );
}
