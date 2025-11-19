export default function getCssVar(name) {
  return getComputedStyle(document.body).getPropertyValue(name).trim();
}
