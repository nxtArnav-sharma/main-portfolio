"use client";
// React Bits DecryptedText (TS-TW), reduced to sequential reveal on mount.
// https://reactbits.dev/text-animations/decrypted-text
import { useEffect, useState } from "react";

export default function DecryptedText({ text }: { text: string }) {
  const [shown, setShown] = useState(text);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pool = "ABCDEF0123456789";
    let step = 0;
    const timer = setInterval(() => {
      step++;
      setShown(
        [...text]
          .map((char, i) =>
            i < step || char === " "
              ? char
              : pool[Math.floor(Math.random() * pool.length)],
          )
          .join(""),
      );
      if (step >= text.length) clearInterval(timer);
    }, 32);
    return () => clearInterval(timer);
  }, [text]);
  return (
    <span className="shape">
      <span className="sr-only">{text}</span>
      <span aria-hidden>{shown}</span>
    </span>
  );
}
