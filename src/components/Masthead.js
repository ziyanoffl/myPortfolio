import React, {useEffect, useRef, useState} from "react";

// Running header, like the top of a printed report page.
export default function Masthead({sections, name, isDark, onToggleTheme}) {
  const [active, setActive] = useState(null);
  const bar = useRef(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const p = max > 0 ? h.scrollTop / max : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, {passive: true});
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(
      entries =>
        entries.forEach(e => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      {rootMargin: "-40% 0px -55% 0px"}
    );
    ["cover", ...sections.map(s => s.id)].forEach(id => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [sections]);

  const current = sections.find(s => s.id === active);

  return (
    <header className="masthead">
      <div className="masthead-inner page">
        <a href="#cover" className="mh-name">
          {name}
        </a>
        <span className="mh-section label" aria-hidden="true">
          {current ? (
            <span className="roll" key={current.id}>
              {current.n} · {current.label}
            </span>
          ) : (
            <span className="roll" key="cover">
              Career Report
            </span>
          )}
        </span>
        <nav className="mh-nav label" aria-label="Sections">
          {sections.map(s => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={active === s.id ? "is-active" : ""}
              title={s.label}
              aria-label={`${s.n}. ${s.label}`}
              aria-current={active === s.id ? "location" : undefined}
            >
              {s.n}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="mh-theme label"
          onClick={onToggleTheme}
        >
          {isDark ? "Day edition" : "Night edition"}
        </button>
      </div>
      <div className="mh-progress" ref={bar} />
    </header>
  );
}
