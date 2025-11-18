export default function FlagEN({ active }) {
  return (
    <img
      src="https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f1ec-1f1e7.svg"
      alt="English"
      className={`w-6 h-4 object-cover transition ${
        active ? "opacity-100" : "opacity-40 grayscale"
      }`}
    />
  );
}
