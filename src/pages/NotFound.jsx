import FuzzyText from "../components/ui/FuzzyText/FuzzyText";
import StarBorder from "../components/ui/StarBorder/StarBorder";

import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-6"
      style={{
        backgroundColor: "#000",
        color: "#fff",
      }}
    >
      {/* 404 */}
      <div className="mb-4">
        <FuzzyText
          fontSize="clamp(3rem, 12vw, 10rem)"
          fontWeight={900}
          color="#fff"
          hoverIntensity={0.5}
        >
          404
        </FuzzyText>
      </div>

      {/* NOT FOUND */}
      <div>
        <FuzzyText
          fontSize="clamp(1.5rem, 6vw, 3rem)"
          fontWeight={700}
          color="#fff" // var(--color-text)
          hoverIntensity={0.5}
        >
          NOT FOUND
        </FuzzyText>
      </div>

      {/* Pulsante */}
      <StarBorder as={Link} to="/" color="magenta" speed="5s">
        <span>Torna alla Home</span>
      </StarBorder>
    </div>
  );
}
