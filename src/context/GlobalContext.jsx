import { createContext, useContext } from "react";
import useTheme from "../hook/useTheme";
import useLang from "../hook/useLang";

const GlobalContext = createContext();

const GlobalProvider = ({ children }) => {
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang } = useLang();

  return (
    <GlobalContext.Provider
      value={{
        theme,
        toggleTheme,
        lang,
        setLang,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

function useGlobalContext() {
  const context = useContext(GlobalContext);
  return context;
}

export { GlobalProvider, useGlobalContext };
