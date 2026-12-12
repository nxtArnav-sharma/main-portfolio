import Navbar from "@/components/layout/Navbar";
import HeroScene from "@/components/three/HeroScene";
import WorksSection from "@/components/sections/WorksSection";
import { ArrowUpRight } from "lucide-react";

export default function Home() {
  return (
    <>
      <HeroScene />
      <Navbar />
      <main>
        <section id="home">
          <div className="title">
            <h1>Arnav Sharma</h1>
            <p className="label">Backend &amp; AI Engineer</p>
          </div>
          <a className="scroll label" href="#about">
            Scroll to explore
          </a>
        </section>
        <section id="about">
          <div className="bio">
            <span className="label">About me</span>
            <h2>Behind the software</h2>
            <p>
              I design scalable backend systems, agentic AI solutions, and
              modern web infrastructure.
            </p>
            <div id="opensource">
              <h3>Open source · YugabyteDB</h3>
              <p>
                I proposed a change to skip unnecessary network calls when
                PostgreSQL subtransactions roll back.
              </p>
              <a
                className="pill"
                href="https://github.com/nxtArnav-sharma/yugabyte-db"
              >
                View repository <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>
        <WorksSection />
        <section id="contact">
          <div className="end">
            <span className="label">Contact</span>
            <h2>Get in touch</h2>
            <a className="email" href="mailto:sharma.arnavsh6@gmail.com">
              sharma.arnavsh6@gmail.com <ArrowUpRight />
            </a>
            <div className="actions">
              <a className="pill" href="https://github.com/nxtArnav-sharma">
                GitHub <ArrowUpRight />
              </a>
              <a
                className="pill"
                href="https://www.linkedin.com/in/arnav-sharma-86a1b91b8/"
              >
                LinkedIn <ArrowUpRight />
              </a>
              <a className="pill" href="#home">
                Back to top
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
