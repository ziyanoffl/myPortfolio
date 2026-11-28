import React, {useEffect} from "react";
import "./App.css";
import Masthead from "./components/Masthead";
import {
  Capabilities,
  Colophon,
  Correspondence,
  Cover,
  Highlights,
  Letter,
  Operations,
  Projects,
  Qualifications
} from "./components/Report";
import {profile, projects} from "./portfolio";
import {useLocalStorage} from "./hooks/useLocalStorage";
import {roman} from "./lib/dates";

const SECTIONS = [
  {id: "highlights", label: "Highlights", C: Highlights},
  {id: "letter", label: "A note from the analyst", C: Letter},
  {id: "operations", label: "Operating review", C: Operations},
  {id: "capabilities", label: "Capabilities", C: Capabilities},
  {id: "qualifications", label: "Qualifications", C: Qualifications},
  projects.length > 0 && {id: "projects", label: "Projects", C: Projects},
  {id: "correspondence", label: "Correspondence", C: Correspondence}
]
  .filter(Boolean)
  .map((s, i) => ({...s, n: roman(i + 1)}));

const systemPrefersDark = () =>
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-color-scheme: dark)").matches;

export default function App() {
  const [isDark, setIsDark] = useLocalStorage(
    "nightEdition",
    systemPrefersDark()
  );

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
  }, [isDark]);

  return (
    <>
      <a className="skip label" href="#highlights">
        Skip to content
      </a>
      <Masthead
        sections={SECTIONS}
        name={profile.name}
        isDark={isDark}
        onToggleTheme={() => setIsDark(!isDark)}
      />
      <main>
        <Cover sections={SECTIONS} />
        {SECTIONS.map(({id, n, C}) => (
          <C key={id} n={n} />
        ))}
      </main>
      <Colophon />
    </>
  );
}
