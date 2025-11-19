import getCssVar from "./getCssVar";

export default function getLiquidColors() {
  return [
    getCssVar("--liquid-1"),
    getCssVar("--liquid-2"),
    getCssVar("--liquid-3"),
  ];
}
