import { useState } from "react";
import { useGlobalContext } from "../context/GlobalContext";

import GlassSurface from "../components/ui/GlassSurface/GlassSurface";
import DecryptedText from "../components/ui/DecryptedText/DecryptedText";
import FlagIT from "../components/ui/flags/FlagIT";
import FlagEN from "../components/ui/flags/FlagEN";
import SunIcon from "./ui/icons/SunIcon";
import MoonIcon from "./ui/icons/MoonIcon";

import styles from "../styles/components/NavBar.module.scss";

export default function NavBar({ items, className = "" }) {
  const { lang, setLang, theme, toggleTheme } = useGlobalContext();
  const [active, setActive] = useState("#home");

  return (
    <div className={`container mx-auto py-4 ${className}`}>
      <GlassSurface
        width="100%"
        borderRadius={50}
        backgroundOpacity={0.1}
        saturation={1}
        borderWidth={0.07}
        displace={0.5}
        distortionScale={-180}
        redOffset={5}
        greenOffset={15}
        blueOffset={25}
        brightness={60}
        opacity={0.8}
        mixBlendMode="screen"
      >
        <div className="flex items-center justify-between px-6 py-3 w-full">
          {/* LEFT NAV */}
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
                    <DecryptedText
                      text={item.label[lang]}
                      animateOn="change"
                      speed={35}
                      maxIterations={10}
                      sequential
                      revealDirection="start"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* RIGHT SETTINGS */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <button onClick={() => setLang("it")}>
                <FlagIT active={lang === "it"} />
              </button>
              <button onClick={() => setLang("en")}>
                <FlagEN active={lang === "en"} />
              </button>
            </div>
            <button
              onClick={toggleTheme}
              className="rounded-full hover:bg-white/10 transition flex items-center justify-center w-10 h-10"
            >
              <span className={styles.themeWrapper}>
                <span
                  className={`${styles.themeInner} ${styles.iconBase} ${
                    theme === "dark" ? styles.iconActive : styles.iconExit
                  }`}
                >
                  <MoonIcon active={theme === "dark"} />
                </span>

                <span
                  className={`${styles.themeInner} ${styles.iconBase} ${
                    theme === "light" ? styles.iconActive : styles.iconExit
                  }`}
                >
                  <SunIcon active={theme === "light"} />
                </span>
              </span>
            </button>
          </div>
        </div>
      </GlassSurface>
    </div>
  );
}
