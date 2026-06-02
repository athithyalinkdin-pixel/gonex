"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useSpring, useMotionValue } from "framer-motion";

export function CustomCursor() {
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 180, damping: 18, mass: 0.08 });
  const springY = useSpring(mouseY, { stiffness: 180, damping: 18, mass: 0.08 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const over = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      setHovered(
        !!(el.closest("a") || el.closest("button") || el.closest("[data-cursor-hover]"))
      );
    };

    const down = () => setClicked(true);
    const up   = () => setClicked(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, [mouseX, mouseY, visible]);

  const size = hovered ? 32 : clicked ? 22 : 26;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="cursor"
          className="fixed top-0 left-0 z-[9999] pointer-events-none"
          style={{ x: springX, y: springY, translateX: "-22%", translateY: "-18%" }}
        >
          <motion.img
            src="/brand/cursor.png"
            alt=""
            animate={{
              width: size,
              height: size,
              rotate: hovered ? -2 : 3,
              opacity: clicked ? 0.6 : 1,
            }}
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
            className="opacity-95"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
