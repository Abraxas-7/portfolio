export default function FlagIT({ active }) {
  return (
    <img
      src="https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f1ee-1f1f9.svg"
      alt="Italiano"
      className={`w-6 h-4 object-cover transition ${
        active ? "opacity-100" : "opacity-40 grayscale"
      }`}
    />
  );
}
