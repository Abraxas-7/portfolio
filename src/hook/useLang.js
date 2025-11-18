import { useState } from "react";

export default function useLang() {
  const [lang, setLang] = useState("it");

  return { lang, setLang };
}
