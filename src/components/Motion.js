import React, {useEffect, useRef} from "react";
import {observeOnce, useInView} from "../hooks/useInView";
import useCountUp from "../hooks/useCountUp";

// Adds .in when scrolled into view; CSS does the (springy) animation.
// Variants: up | fade | lines | rule | fig
export function Reveal({
  as: Tag = "div",
  variant = "up",
  delay = 0,
  className = "",
  style,
  children,
  ...rest
}) {
  const ref = useRef(null);
  useEffect(
    () =>
      observeOnce(ref.current, () => {
        if (ref.current) ref.current.classList.add("in");
      }),
    []
  );
  return (
    <Tag
      ref={ref}
      className={`reveal reveal-${variant} ${className}`}
      style={{"--d": `${delay}ms`, ...style}}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Words that rise out of a baseline mask. Use inside <Reveal variant="lines">.
export function Lines({text}) {
  const words = text.split(" ");
  return words.map((word, i) => (
    <React.Fragment key={i}>
      <span className="w">
        <span className="w-i" style={{"--i": i}}>
          {word}
        </span>
      </span>
      {i < words.length - 1 ? " " : null}
    </React.Fragment>
  ));
}

export function Counter({value, suffix = ""}) {
  const [ref, seen] = useInView();
  const n = useCountUp(value, seen);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}
