"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const springX = useSpring(rawX, { stiffness: 120, damping: 18, mass: 0.6 });
  const springY = useSpring(rawY, { stiffness: 120, damping: 18, mass: 0.6 });

  const SELECTORS =
    "a, button, [role='button'], [data-cursor], label, select, input[type='submit'], input[type='button']";

  const selectorsRef = useRef(SELECTORS);

  useEffect(() => {
    if (navigator.maxTouchPoints > 0) {
      setIsTouch(true);
      return;
    }

    document.body.classList.add("custom-cursor-active");

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const onEnter = () => setVisible(true);
    const onLeave = () => setVisible(false);
    const onDown = () => setClicked(true);
    const onUp = () => setClicked(false);

    const onOver = (e: MouseEvent) => {
      if ((e.target as Element)?.closest(selectorsRef.current)) setHovered(true);
    };
    const onOut = (e: MouseEvent) => {
      if ((e.target as Element)?.closest(selectorsRef.current)) setHovered(false);
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseenter", onEnter);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, [rawX, rawY, visible]);

  if (isTouch) return null;

  const ringSize = clicked ? 20 : hovered ? 48 : 32;
  const dotSize = clicked ? 4 : hovered ? 0 : 8;

  return (
    <>
      {/* Outer ring — spring lag */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-9998 rounded-full"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          border: `1.5px solid ${hovered ? "rgba(245,158,11,0.9)" : "rgba(245,158,11,0.5)"}`,
          boxShadow: hovered
            ? "0 0 16px rgba(245,158,11,0.3), inset 0 0 8px rgba(245,158,11,0.06)"
            : "0 0 8px rgba(245,158,11,0.15)",
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? (hovered ? 1 : 0.55) : 0,
          backgroundColor: hovered ? "rgba(245,158,11,0.07)" : "rgba(0,0,0,0)",
        }}
        transition={{
          width:           { type: "spring", stiffness: 260, damping: 22 },
          height:          { type: "spring", stiffness: 260, damping: 22 },
          opacity:         { duration: 0.2 },
          backgroundColor: { duration: 0.2 },
        }}
      />

      {/* Inner dot — immediate follow */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-9999 rounded-full"
        style={{
          x: rawX,
          y: rawY,
          translateX: "-50%",
          translateY: "-50%",
          backgroundColor: "#f59e0b",
          boxShadow: "0 0 10px rgba(245,158,11,0.7), 0 0 4px rgba(245,158,11,0.9)",
        }}
        animate={{
          width:   dotSize,
          height:  dotSize,
          opacity: visible && !hovered ? 1 : 0,
        }}
        transition={{
          width:   { type: "spring", stiffness: 400, damping: 28 },
          height:  { type: "spring", stiffness: 400, damping: 28 },
          opacity: { duration: 0.15 },
        }}
      />
    </>
  );
}
