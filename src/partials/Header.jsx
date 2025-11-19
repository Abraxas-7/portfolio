import { useState, useEffect } from "react";
import { useGlobalContext } from "../context/GlobalContext";

import LiquidEther from "../components/ui/LiquidEther/LiquidEther";
import getLiquidColors from "../utils/getLiquidColors";

import NavBar from "../components/NavBar";

export default function Header({ data }) {
  const { theme } = useGlobalContext();

  const [liquidColors, setLiquidColors] = useState(getLiquidColors());

  useEffect(() => {
    requestAnimationFrame(() => {
      setLiquidColors(getLiquidColors());
    });
  }, [theme]);

  return (
    <header className="relative w-full h-screen overflow-hidden">
      {/* BACKGROUND LIQUID */}
      <div className="absolute inset-0">
        <LiquidEther
          key={liquidColors.join("-")}
          colors={liquidColors}
          mouseForce={20}
          cursorSize={100}
          isViscous={false}
          viscous={30}
          iterationsViscous={32}
          iterationsPoisson={32}
          resolution={0.5}
          isBounce={false}
          autoDemo={true}
          autoSpeed={0.5}
          autoIntensity={2.2}
          takeoverDuration={0.25}
          autoResumeDelay={3000}
          autoRampDuration={0.6}
        />
      </div>

      {/* NAVBAR */}
      <NavBar
        items={data.navbar}
        className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl z-50 px-4"
      />

      {/* HERO TEXT */}
      <div className="flex flex-col justify-center items-center h-full text-center px-6">
        <h1 className="text-6xl font-bold mb-4">
          Ciao, sono <span className="text-(--color-accent)">Arbi</span>
        </h1>

        <p className="text-xl opacity-90 max-w-2xl">
          Web Developer • UI/UX Lover • React Engineer
        </p>
      </div>
    </header>
  );
}
