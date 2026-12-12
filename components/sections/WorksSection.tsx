"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Play,
  Pause,
  Gift,
  Pill,
  Image as Picture,
  Bot,
} from "lucide-react";
import { projects } from "@/data/projects";
import "./work.css";

const icons: Record<string, typeof Gift> = {
  DiscordGiveawayBot: Gift,
  MediStock_PRO: Pill,
  CODSOFT: Picture,
  "Discord-Bot": Bot,
};
const number = (n: number) => String(n).padStart(2, "0");

export default function WorksSection({ all = false }: { all?: boolean }) {
  const count = all ? projects.length : 5;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const section = useRef<HTMLElement>(null);
  const start = useRef([0, 0]);
  const project = projects[index];
  const Icon = icons[project.repo ?? ""] ?? Bot;
  const Heading = all ? "h1" : "h2";

  function move(step: number) {
    setPlaying(false);
    setIndex((i) => (i + step + count) % count);
  }

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), 8000);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setPlaying(false);
    });
    observer.observe(section.current!);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, [playing, count]);

  return (
    <section
      id="works"
      ref={section}
      aria-labelledby="work-heading"
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          move(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className="work">
        <div className="work-heading">
          <Heading id="work-heading">
            {all ? "All projects" : "Selected work"}
          </Heading>
          {all ? (
            // Native fragment navigation avoids a duplicated #works on cached routes.
            // eslint-disable-next-line @next/next/no-html-link-for-pages
            <a href="/#works">
              <ArrowLeft /> Portfolio
            </a>
          ) : (
            <Link href="/projects">
              All {projects.length} projects <ArrowUpRight />
            </Link>
          )}
        </div>
        <div
          className="stage"
          aria-live={playing ? "off" : "polite"}
          aria-atomic="true"
          onTouchStart={(e) => {
            start.current = [e.touches[0].clientX, e.touches[0].clientY];
          }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - start.current[0];
            const dy = e.changedTouches[0].clientY - start.current[1];
            if (Math.abs(dx) > Math.max(55, Math.abs(dy) * 1.5))
              move(dx < 0 ? 1 : -1);
          }}
        >
          <article key={project.title} className="feature">
            <div className="visual">
              {project.image ? (
                <Image
                  fill
                  sizes="(max-width: 760px) 90vw, 43vw"
                  src={"/" + project.image}
                  alt={project.title + " preview"}
                />
              ) : (
                <div className="orbit" aria-hidden>
                  <Icon strokeWidth={1} />
                  <i />
                  <i />
                  <i />
                </div>
              )}
            </div>
            <div className="story">
              <div className="label">{project.stack}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="actions">
                {project.repo && (
                  <a
                    className="pill"
                    href={"https://github.com/nxtArnav-sharma/" + project.repo}
                  >
                    Source <ArrowUpRight />
                  </a>
                )}
                {project.demo && (
                  <a className="pill" href={project.demo}>
                    {index === 0 ? "Releases" : "Live demo"} <ArrowUpRight />
                  </a>
                )}
                {project.title === "TaskFlow" && (
                  <a className="pill" href="/taskflow-stack.png">
                    Diagram <ArrowUpRight />
                  </a>
                )}
              </div>
            </div>
          </article>
        </div>
        <div className="controls">
          <button
            className="round"
            aria-label="Previous project"
            onClick={() => move(-1)}
          >
            <ArrowLeft />
          </button>
          <button
            className="round"
            aria-label="Next project"
            onClick={() => move(1)}
          >
            <ArrowRight />
          </button>
          <span>
            {number(index + 1)} / {number(count)}
          </span>
          <div className="track">
            <b
              key={index}
              style={{
                width: 100 / count + "%",
                left: (index * 100) / count + "%",
              }}
            />
          </div>
          <button
            className="round"
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            onClick={() => setPlaying(!playing)}
          >
            {playing ? <Pause /> : <Play />}
          </button>
        </div>
      </div>
    </section>
  );
}
