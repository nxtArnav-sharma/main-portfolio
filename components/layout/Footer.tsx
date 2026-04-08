"use client";

import React from "react";

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.15-.27-2.28-1-3.2.28-1.15.28-2.35 0-3.5 0 0-1 .35-3 1.9-2.64-.5-5.36-.5-8 0C6 2.15 5 1.8 5 1.8c-.28 1.15-.28 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5A4.8 4.8 0 0 0 9 18v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function MailIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/nxtArnav-sharma",
    icon: GithubIcon,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/arnav-sharma-86a1b91b8/",
    icon: LinkedinIcon,
  },
  {
    name: "Email",
    href: "mailto:sharma.arnavsh6@gmail.com",
    icon: MailIcon,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 py-spacing-xl bg-background">
      <div className="container-custom">

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-spacing-lg">

          {/* Brand */}
          <div className="space-y-spacing-xs">
            <h3 className="text-xl font-bold tracking-tight text-text-primary">
              Arnav
            </h3>

            <p className="label-small">
              Backend Developer • Systems Engineer
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-spacing-md">
            {socialLinks.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
                >
              <Icon width={20} height={20} />
                  <span className="hidden sm:inline text-sm">
                    {link.name}
                  </span>
                </a>
              );
            })}
          </div>

        </div>

        <div className="mt-spacing-xl pt-spacing-md border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-spacing-md">

          <p className="text-xs text-text-secondary">
            © {year} Arnav. All rights reserved.
          </p>

          <p className="text-xs text-text-secondary italic">
            Built with Next.js, Tailwind and creativity.
          </p>

        </div>

      </div>
    </footer>
  );
}
