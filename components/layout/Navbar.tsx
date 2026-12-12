"use client";
import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import DecryptedText from "../ui/DecryptedText";

const links = ["Home", "About", "Work", "Contact"];
const ids = ["home", "about", "works", "contact"];

function wind() {
  const context = new AudioContext();
  const buffer = context.createBuffer(
    1,
    context.sampleRate * 8,
    context.sampleRate,
  );
  const data = buffer.getChannelData(0);
  let sample = 0;
  for (let i = 0; i < data.length; i++) {
    sample = (sample + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    data[i] = sample;
  }
  const source = context.createBufferSource(),
    filter = context.createBiquadFilter(),
    gain = context.createGain();
  source.buffer = buffer;
  source.loop = true;
  filter.frequency.value = 600;
  const lfo = context.createOscillator(),
    depth = context.createGain();
  lfo.frequency.value = 0.07;
  depth.gain.value = 260;
  lfo.connect(depth).connect(filter.frequency);
  gain.gain.value = 0;
  gain.gain.linearRampToValueAtTime(0.42, context.currentTime + 0.8);
  source.connect(filter).connect(gain).connect(context.destination);
  source.start();
  lfo.start();
  return context;
}

export default function Navbar() {
  const dialog = useRef<HTMLDialogElement>(null);
  const audio = useRef<AudioContext | null>(null);
  const [sound, toggle] = useState(false);
  const [current, set] = useState(0);
  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)!);
    function update() {
      set(
        sections.filter(
          (s) => s.getBoundingClientRect().top <= innerHeight * 0.5,
        ).length - 1,
      );
    }
    update();
    window.addEventListener("scroll", update);
    return () => {
      window.removeEventListener("scroll", update);
      audio.current?.close();
    };
  }, []);
  const items = links.map((link, i) => (
    <a
      key={link}
      href={"#" + ids[i]}
      aria-current={current === i ? "location" : undefined}
      onClick={() => dialog.current?.close()}
    >
      {link}
    </a>
  ));
  return (
    <>
      <header>
        <a className="brand" href="#home">
          <svg viewBox="0 0 64 56" aria-hidden>
            <path d="M0 8 27 21 61 2 35 34 14 51 21 30Z" fill="currentColor" />
            <path fill="#777" d="m21 30 40-28-34 19Z" />
          </svg>
          Arnav
          <br />
          Sharma
        </a>
        <div className="rule" />
        <button
          className="round solid"
          aria-label="Open menu"
          onClick={() => dialog.current?.showModal()}
        >
          <Menu />
        </button>
        <nav>{items.slice(1)}</nav>
      </header>
      <dialog className="menu" aria-label="Navigation" ref={dialog}>
        <button
          className="round solid close"
          aria-label="Close menu"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        {items}
      </dialog>
      <div className="counter label">
        <DecryptedText key={current} text={"0" + (current + 1)} />
        <b />
        04
      </div>
      <button
        className="sound round"
        aria-label="Wind sound"
        aria-pressed={sound}
        onClick={() => {
          if (sound) audio.current?.suspend();
          else {
            audio.current ??= wind();
            audio.current.resume();
          }
          toggle(!sound);
        }}
      >
        <i />
        <i />
        <i />
        <i />
        <i />
      </button>
    </>
  );
}
