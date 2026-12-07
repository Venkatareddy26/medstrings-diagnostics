import { createContext, useContext, useEffect, useRef, useState } from "react";

const MotionContext = createContext(false);
export const useReducedMotion = () => useContext(MotionContext);

export function MotionProvider({ children }) {
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    document.body.classList.toggle(
      "motion-ready",
      !reduced && "IntersectionObserver" in window,
    );
    return () => document.body.classList.remove("motion-ready");
  }, [reduced]);
  return <MotionContext value={reduced}>{children}</MotionContext>;
}

export function Reveal({
  as: Element = "div",
  className = "",
  children,
  ...props
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (visible || reduced || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -25px 0px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visible, reduced]);
  return (
    <Element
      ref={ref}
      className={`${className} reveal-target ${visible || reduced ? "is-visible" : ""}`}
      onFocusCapture={() => setVisible(true)}
      {...props}
    >
      {children}
    </Element>
  );
}

export function Count({ value }) {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(value);
  useEffect(() => {
    if (reduced) return;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / 900, 1);
      setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, reduced]);
  return <strong data-count={value}>{reduced ? value : count}</strong>;
}

export function useScrollState() {
  const [state, setState] = useState({ scrolled: false, showTop: false });
  useEffect(() => {
    let frame = null;
    const update = () => {
      frame = null;
      const scrolled = window.scrollY > 25;
      const showTop = window.scrollY >= 850;
      setState((previous) =>
        previous.scrolled === scrolled && previous.showTop === showTop
          ? previous
          : { scrolled, showTop },
      );
    };
    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);
  return state;
}

export function useActiveSection() {
  const [active, setActive] = useState("catalogue");
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 },
    );
    ["catalogue", "home-collection", "centres"].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}
