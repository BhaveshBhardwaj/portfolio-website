import { Trophy, Package, Code, Brain, Github, Award, Linkedin } from "lucide-react"

const items = [
  {
    icon: Package,
    title: "4000+ NPM Downloads",
    desc: "Across published packages including the ADBIS ecosystem.",
    color: "bg-comic-yellow",
    rotate: "-rotate-2",
  },
  {
    icon: Trophy,
    title: "Multiple NPM Packages Shipped",
    desc: "Real, versioned, documented SDKs used by developers.",
    color: "bg-comic-pink",
    textWhite: true,
    rotate: "rotate-1",
  },
  {
    icon: Code,
    title: "400+ LeetCode Solved",
    desc: "1700+ rated with strong DSA fundamentals across all major topics.",
    color: "bg-comic-blue",
    rotate: "rotate-2",
  },
  {
    icon: Brain,
    title: "AI/ML Programmer Intern",
    desc: "Lumania Pvt. Ltd. — vision transformers in production.",
    color: "bg-comic-green",
    rotate: "-rotate-1",
  },
  {
    icon: Github,
    title: "Production-Ready ML Systems",
    desc: "End-to-end pipelines: data → training → eval → ship.",
    color: "bg-comic-orange",
    rotate: "rotate-1",
  },
  {
    icon: Award,
    title: "DeepLearning.AI Certifications",
    desc: "ML, Deep Learning, and GAN specializations.",
    color: "bg-comic-purple",
    textWhite: true,
    rotate: "-rotate-2",
  },
]

export function Achievements() {
  return (
    <section id="achievements" className="relative px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col items-start gap-2">
          <span className="font-script text-2xl text-comic-pink sm:text-3xl">
            Wins worth celebrating 🏆
          </span>
          <h2 className="inline-block -rotate-1 rounded-xl border-comic-thick bg-comic-purple px-4 py-2 text-3xl font-extrabold tracking-tight text-white shadow-comic sm:text-4xl md:text-5xl">
            ACHIEVEMENTS
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, ...a }) => (
            <div
              key={a.title}
              className={`${a.color} ${a.rotate} rounded-2xl border-comic-thick p-5 shadow-comic transition-transform hover:-translate-y-1 hover:rotate-0 ${
                a.textWhite ? "text-white" : ""
              }`}
            >
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border-comic bg-card text-foreground shadow-comic-sm">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-extrabold leading-tight">{a.title}</h3>
              <p className="mt-1 text-sm font-medium opacity-90">{a.desc}</p>
            </div>
          ))}
        </div>

        {/* LinkedIn timeline callout */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="rotate-[-1deg] rounded-2xl border-comic-thick bg-card p-6 shadow-comic lg:col-span-2">
            <h3 className="text-xl font-extrabold uppercase tracking-tight sm:text-2xl">
              Building in public on LinkedIn
            </h3>
            <p className="mt-2 text-base font-medium leading-relaxed text-foreground/85 sm:text-lg">
              Consistently sharing my learning journey, DevOps progress, AI experiments, and
              engineering work — turning every project into a public story other builders can
              learn from.
            </p>
            <a
              href="https://www.linkedin.com/in/bhaveshbhardwaj7/"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-xl border-comic-thick bg-comic-blue px-4 py-2 text-sm font-extrabold shadow-comic-sm transition-transform hover:-translate-y-0.5"
            >
              <Linkedin className="h-4 w-4" /> Follow on LinkedIn
            </a>
          </div>
          <div className="rotate-1 rounded-2xl border-comic-thick bg-comic-cyan p-6 shadow-comic">
            <h4 className="text-lg font-extrabold uppercase tracking-tight">
              Vision + Speech + Backend
            </h4>
            <p className="mt-2 text-sm font-semibold leading-relaxed">
              Expertise spanning vision transformers, speech recognition, generative models, and
              the backend systems that ship them.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
