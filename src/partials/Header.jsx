import NavBar from "../components/NavBar";

export default function Header({ lang, setLang, data }) {
  return (
    <header>
      <NavBar lang={lang} setLang={setLang} items={data.navbar} />
    </header>
  );
}
