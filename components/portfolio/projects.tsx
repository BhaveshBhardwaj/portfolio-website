"use client"

import { useState } from "react"
import { Github, ArrowUpRight } from "lucide-react"

type Project = {
  title: string
  category: "AI/ML" | "Backend" | "Open Source" | "NPM"
  description: string
  highlights: string[]
  tags: string[]
  color: string
  textWhite?: boolean
  rotate: string
  href?: string
}

const projects: Project[] = [
  {
    title: "SAR → EO Satellite Image Translation",
    category: "AI/ML",
    description:
      "CycleGAN (~54M parameters) translating SAR to EO satellite imagery on the Sen12MS dataset, with a custom geospatial preprocessing pipeline.",
    highlights: ["SSIM 0.5962", "PSNR 20.94", "Adversarial + cycle-consistency"],
    tags: ["PyTorch", "CycleGAN", "Remote Sensing", "GANs"],
    color: "bg-comic-yellow",
    rotate: "-rotate-2",
    href: "https://github.com/BhaveshBhardwaj",
  },
  {
    title: "Hindi Medical Speech Recognition",
    category: "AI/ML",
    description:
      "Fine-tuned Whisper-Tiny on a domain-specific Hindi medical speech corpus with parameter-efficient fine-tuning and LR warmup.",
    highlights: ["~16% WER reduction", "Seq2seq training", "Log-mel pipeline"],
    tags: ["Whisper", "Transformers", "Speech AI", "Python"],
    color: "bg-comic-pink",
    textWhite: true,
    rotate: "rotate-1",
    href: "https://github.com/BhaveshBhardwaj",
  },
  {
    title: "Skin Disease Classification",
    category: "AI/ML",
    description:
      "Fine-tuned Swin Transformer V2-Tiny on 35.5k dermoscopic images across 71 disease classes with rich augmentation.",
    highlights: ["~91% top-1 accuracy", "AdamW + cosine LR", "Label smoothing"],
    tags: ["Vision Transformers", "PyTorch", "Medical AI", "Computer Vision"],
    color: "bg-comic-blue",
    rotate: "rotate-2",
    href: "https://github.com/BhaveshBhardwaj",
  },
  {
    title: "ADBIS Ecosystem",
    category: "NPM",
    description:
      "A real-time breach detection ecosystem powered by multiple NPM packages: client SDKs, dashboards, shared systems, and the orchestration control plane.",
    highlights: ["4000+ combined downloads", "Realtime client + control plane", "Versioned, documented SDKs"],
    tags: ["Node.js", "NPM", "Security", "Realtime"],
    color: "bg-comic-green",
    rotate: "-rotate-1",
    href: "https://www.npmjs.com/~bhaveshbhardwaj7",
  },
  {
    title: "Gita Bot",
    category: "Open Source",
    description:
      "Voice-enabled Rust-based RAG assistant with Bhagavad Gita-grounded retrieval and intelligent response generation.",
    highlights: ["Rust performance", "RAG pipeline", "Voice interface"],
    tags: ["Rust", "RAG", "LLMs", "Voice AI"],
    color: "bg-comic-orange",
    rotate: "rotate-1",
    href: "https://github.com/BhaveshBhardwaj",
  },
  {
    title: "BTC RL Trader",
    category: "AI/ML",
    description:
      "Reinforcement learning Bitcoin trading agent built with Gymnasium and Stable Baselines3, exploring policy gradient strategies.",
    highlights: ["Custom trading env", "PPO baseline", "Reward shaping"],
    tags: ["Reinforcement Learning", "Python", "Trading AI"],
    color: "bg-comic-purple",
    textWhite: true,
    rotate: "-rotate-2",
    href: "https://github.com/BhaveshBhardwaj",
  },
]

const categories = ["All", "AI/ML", "Backend", "Open Source", "NPM"] as const

export function Projects() {
  const [active, setActive] = useState<(typeof categories)[number]>("All")

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active)

  const catColors: Record<string, string> = {
    All: "bg-comic-yellow",
    "AI/ML": "bg-comic-pink",
    Backend: "bg-comic-blue",
    "Open Source": "bg-comic-green",
    NPM: "bg-comic-orange",
  }

  return (
    <section id="projects" className="relative px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col items-start gap-2">
          <span className="font-script text-2xl text-comic-pink sm:text-3xl">
            Real systems that ship 🚀
          </span>
          <h2 className="inline-block -rotate-1 rounded-xl border-comic-thick bg-comic-yellow px-4 py-2 text-3xl font-extrabold tracking-tight shadow-comic sm:text-4xl md:text-5xl">
            PROJECTS
          </h2>
        </div>

        {/* Category buttons */}
        <div className="mb-10 flex flex-wrap gap-3">
          {categories.map((c) => {
            const isActive = active === c
            return (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`rounded-xl border-comic-thick px-4 py-2 text-sm font-extrabold transition-transform ${
                  isActive
                    ? `${catColors[c]} -translate-y-0.5 shadow-comic ${c === "AI/ML" ? "text-white" : ""}`
                    : "bg-card shadow-comic-sm hover:-translate-y-0.5"
                }`}
              >
                {c}
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((p) => (
            <article
              key={p.title}
              className={`${p.color} ${p.rotate} group relative flex flex-col rounded-2xl border-comic-thick p-6 shadow-comic transition-transform hover:-translate-y-1 hover:rotate-0 ${
                p.textWhite ? "text-white" : ""
              }`}
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="rounded-md border-comic bg-card px-2 py-1 text-xs font-extrabold uppercase tracking-wider text-foreground shadow-comic-sm">
                  {p.category}
                </span>
                {p.href && (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${p.title}`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border-comic bg-card text-foreground shadow-comic-sm transition-transform group-hover:-translate-y-0.5"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>

              <h3 className="text-xl font-extrabold leading-tight sm:text-2xl">{p.title}</h3>
              <p className={`mt-2 text-sm font-medium leading-relaxed sm:text-base ${p.textWhite ? "opacity-95" : "opacity-90"}`}>
                {p.description}
              </p>

              <ul className="mt-4 space-y-1.5 text-sm font-semibold">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span aria-hidden>→</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border-comic bg-card px-2 py-1 text-xs font-bold text-foreground shadow-comic-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://github.com/BhaveshBhardwaj"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border-comic-thick bg-foreground px-5 py-3 text-sm font-extrabold text-background shadow-comic transition-transform hover:-translate-y-0.5"
          >
            <Github className="h-4 w-4" /> View all on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
