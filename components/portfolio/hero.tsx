"use client"

import { Download, ArrowRight, Github, Linkedin, Package, Sparkles, Twitter } from "lucide-react"

type Stat = {
  value: string
  label: string
  color: string
  textWhite?: boolean
}

const stats: Stat[] = [
  { value: "4000+", label: "NPM Downloads", color: "bg-comic-pink", textWhite: true },
  { value: "800+", label: "LeetCode Solved", color: "bg-comic-blue" },
  { value: "1700+", label: "LeetCode Rating", color: "bg-comic-yellow" },
  { value: "9.14", label: "CGPA / DTU", color: "bg-comic-green" },
]

const RESUME_URL =
  "https://drive.google.com/file/d/1K9tmvig6UGD9b5gSEZq5U24H2Xcy_97S/view?usp=sharing"

export function Hero() {
  return (
    <section id="home" className="relative px-4 pt-10 pb-20 sm:pt-16">
      <div className="mx-auto max-w-6xl">
        {/* Profile + name */}
        <div className="flex flex-col items-center text-center">
          {/* Profile photo */}
          <div className="relative mb-8">
            <div className="absolute -inset-3 -z-10 rotate-6 rounded-full bg-comic-cyan border-comic-thick shadow-comic" />
            <div className="relative h-36 w-36 overflow-hidden rounded-full border-comic-thick bg-card shadow-comic sm:h-44 sm:w-44">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/bhavesh.png"
                alt="Bhavesh Bhardwaj"
                className="h-full w-full object-cover"
                style={{ objectPosition: "50% 28%" }}
              />
            </div>
            <span className="absolute -right-3 -top-3 inline-flex h-11 w-11 items-center justify-center rounded-full border-comic-thick bg-comic-yellow shadow-comic-sm">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="absolute -bottom-2 -left-3 -rotate-6 rounded-lg border-comic bg-comic-pink px-2 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-comic-sm">
              Hello!
            </span>
          </div>

          {/* Stacked name blocks */}
          <h1 className="flex flex-col items-center gap-3 text-balance">
            <span
              className="inline-block -rotate-2 rounded-2xl border-comic-thick bg-comic-yellow px-6 py-3 text-5xl font-extrabold leading-none tracking-tight shadow-comic sm:px-10 sm:py-5 sm:text-7xl md:text-8xl"
            >
              BHAVESH
            </span>
            <span
              className="inline-block rotate-2 rounded-2xl border-comic-thick bg-comic-pink px-6 py-3 text-5xl font-extrabold leading-none tracking-tight text-white shadow-comic sm:px-10 sm:py-5 sm:text-7xl md:text-8xl"
            >
              BHARDWAJ
            </span>
          </h1>

          {/* Handwritten subtitle */}
          <p className="mt-6 font-script text-3xl text-foreground sm:text-4xl">
            ML Engineer &amp; Software Builder{" "}
            <span aria-hidden className="text-comic-orange">
              ✨
            </span>
          </p>

          {/* Yellow info card */}
          <div className="mt-8 max-w-2xl -rotate-1 rounded-2xl border-comic-thick bg-comic-yellow p-5 text-left shadow-comic sm:p-6">
            <ul className="space-y-2 text-base font-semibold sm:text-lg">
              <li className="flex gap-2">
                <span aria-hidden>→</span>
                <span>Building intelligent systems &amp; scalable software</span>
              </li>
              <li className="flex gap-2">
                <span aria-hidden>→</span>
                <span>Developing AI products, backend systems &amp; ML pipelines</span>
              </li>
              <li className="flex gap-2">
                <span aria-hidden>→</span>
                <span>Open-source contributor &amp; NPM package creator</span>
              </li>
            </ul>
          </div>

          {/* CTA buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border-comic-thick bg-foreground px-5 py-3 text-sm font-extrabold text-background shadow-comic transition-transform hover:-translate-y-0.5 hover:rotate-[-1deg] sm:text-base"
            >
              <Download className="h-4 w-4" /> View Resume
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl border-comic-thick bg-comic-green px-5 py-3 text-sm font-extrabold shadow-comic transition-transform hover:-translate-y-0.5 hover:rotate-[1deg] sm:text-base"
            >
              Explore Portfolio <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Social */}
          <div className="mt-5 flex items-center gap-3">
            <a
              href="https://www.linkedin.com/in/bhaveshbhardwaj7/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-xl border-comic bg-comic-blue shadow-comic-sm transition-transform hover:-translate-y-0.5"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="https://github.com/BhaveshBhardwaj"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-11 w-11 items-center justify-center rounded-xl border-comic bg-card shadow-comic-sm transition-transform hover:-translate-y-0.5"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://x.com/bitterbhavesh"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
              className="flex h-11 w-11 items-center justify-center rounded-xl border-comic bg-foreground text-background shadow-comic-sm transition-transform hover:-translate-y-0.5"
            >
              <Twitter className="h-5 w-5" />
            </a>
            <a
              href="https://www.npmjs.com/~bhaveshbhardwaj7"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="NPM"
              className="flex h-11 w-11 items-center justify-center rounded-xl border-comic bg-comic-pink text-white shadow-comic-sm transition-transform hover:-translate-y-0.5"
            >
              <Package className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Stats cards */}
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s, i) => {
            const rotations = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"]
            return (
              <div
                key={s.label}
                className={`${s.color} ${rotations[i]} rounded-2xl border-comic-thick p-4 text-center shadow-comic transition-transform hover:-translate-y-1 ${
                  s.textWhite ? "text-white" : ""
                }`}
              >
                <div className="text-3xl font-extrabold sm:text-4xl">{s.value}</div>
                <div className="mt-1 text-xs font-bold uppercase tracking-wider sm:text-sm">{s.label}</div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
