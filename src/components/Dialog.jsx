import { useEffect, useRef } from "react";
import Icon from "./Icon.jsx";
import { useReducedMotion } from "../hooks/useMotion.jsx";

export default function Dialog({
  id,
  open,
  title,
  label,
  closeLabel,
  heading = false,
  className = "drawer",
  onClose,
  children,
}) {
  const ref = useRef(null);
  const animationRef = useRef(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open) {
      const animation = animationRef.current;
      animationRef.current = null;
      animation?.cancel();
      if (dialog.open) dialog.close();
    }
  }, [open]);
  useEffect(
    () => () => {
      const animation = animationRef.current;
      animationRef.current = null;
      animation?.cancel();
    },
    [],
  );

  function requestClose() {
    const dialog = ref.current;
    if (!dialog.open || animationRef.current) return;
    if (reduced || !dialog.animate) {
      onClose();
      return;
    }
    const end =
      className === "drawer"
        ? "translateX(35px)"
        : "translateY(12px) scale(.98)";
    const animation = dialog.animate(
      [
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: end },
      ],
      { duration: 180, easing: "ease-in", fill: "forwards" },
    );
    animationRef.current = animation;
    animation.finished
      .catch(() => {})
      .finally(() => {
        if (animationRef.current !== animation) return;
        onClose();
      });
  }

  return (
    <dialog
      ref={ref}
      id={id}
      className={className}
      aria-label={label || title}
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClose={() => {
        if (open) onClose();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        )
          requestClose();
      }}
    >
      <div className="drawer-header">
        {heading ? <h2>{title}</h2> : <span>{title}</span>}
        <button
          className="icon-button"
          aria-label={closeLabel || `Close ${title.toLowerCase()}`}
          onClick={requestClose}
        >
          <Icon name="close" />
        </button>
      </div>
      {typeof children === "function" ? children(requestClose) : children}
    </dialog>
  );
}
