"use client";
import { useRef, useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
export default function HeroScene() {
  const [paused, setPaused] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const controller = new AbortController();
    const el = canvas.current!;
    if (el.getContext("webgl2", { antialias: true })) {
      import("./sky")
        .then((module) => module.mount(el, controller.signal))
        .catch(() => el.classList.remove("ready"));
    }
    return () => controller.abort();
  }, []);
  return (
    <>
      <canvas aria-hidden ref={canvas} data-paused={paused} />
      <button
        className="pause round"
        aria-label={paused ? "Play animation" : "Pause animation"}
        onClick={() => {
          setPaused(!paused);
          canvas.current?.dispatchEvent(new Event("play"));
        }}
      >
        {paused ? <Play /> : <Pause />}
      </button>
    </>
  );
}
