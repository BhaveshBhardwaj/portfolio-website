import { Brain, Cpu, Network, Package } from "lucide-react"

const achievements = [
  {
    icon: Cpu,
    title: "TECHNICAL EXCELLENCE",
    desc: "8.91 CGPA at DTU with strong CS fundamentals.",
    color: "bg-comic-blue",
    rotate: "-rotate-2",
  },
  {
    icon: Network,
    title: "OPEN SOURCE IMPACT",
    desc: "Multiple shipped NPM packages used by real teams.",
    color: "bg-comic-green",
    rotate: "rotate-2",
  },
  {
    icon: Brain,
    title: "AI RESEARCH MINDSET",
    desc: "Vision Transformers, GANs, Whisper fine-tuning.",
    color: "bg-comic-orange",
    rotate: "rotate-1",
  },
  {
    icon: Package,
    title: "4000+ DOWNLOADS",
    desc: "Across the ADBIS package ecosystem on NPM.",
    color: "bg-comic-purple",
    rotate: "-rotate-1",
  },
]

export function About() {
  return (
    <section id="about" className="relative px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col items-start gap-2">
          <span className="font-script text-2xl text-comic-orange sm:text-3xl">
            What drives my work ✦
          </span>
          <h2 className="inline-block -rotate-1 rounded-xl border-comic-thick bg-card px-4 py-2 text-3xl font-extrabold tracking-tight shadow-comic sm:text-4xl md:text-5xl">
            ABOUT ME
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          {/* Left side */}
          <div className="space-y-5 lg:col-span-3">
            <div className="rotate-[-0.5deg] rounded-2xl border-comic-thick bg-card p-6 shadow-comic">
              <h3 className="mb-3 text-2xl font-extrabold leading-tight sm:text-3xl">
                TURNING AI INTO REAL-WORLD SYSTEMS
              </h3>
              <p className="text-base leading-relaxed text-foreground/85 sm:text-lg">
                Computer Science undergraduate at{" "}
                <span className="font-bold">Delhi Technological University</span> focused on
                machine learning, scalable software systems, backend engineering, and applied AI.
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-2 text-sm font-bold sm:text-base">
                {[
                  "Transformer Architectures",
                  "Computer Vision",
                  "Speech AI",
                  "Backend Systems",
                  "NPM Ecosystems",
                  "Developer Tooling",
                ].map((t) => (
                  <li
                    key={t}
                    className="rounded-lg border-comic bg-comic-paper px-3 py-2 shadow-comic-sm"
                  >
                    → {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rotate-[0.5deg] rounded-2xl border-comic-thick bg-comic-yellow p-6 shadow-comic">
              <p className="text-base font-semibold leading-relaxed sm:text-lg">
                Strong foundation in DSA, operating systems, DBMS, networking, and scalable system
                design — with{" "}
                <span className="rounded bg-foreground px-2 py-0.5 text-background">
                  800+ LeetCode problems
                </span>{" "}
                solved at a{" "}
                <span className="rounded bg-foreground px-2 py-0.5 text-background">
                  1700+ rating
                </span>
                . I love shipping things that real people use.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="-rotate-2 rounded-2xl border-comic-thick bg-card p-4 text-center shadow-comic-sm">
                <div className="text-3xl font-extrabold">8.91</div>
                <div className="text-xs font-bold uppercase tracking-wider">CGPA</div>
              </div>
              <div className="rotate-2 rounded-2xl border-comic-thick bg-comic-pink p-4 text-center text-white shadow-comic-sm">
                <div className="text-3xl font-extrabold">800+</div>
                <div className="text-xs font-bold uppercase tracking-wider">DSA Problems</div>
              </div>
            </div>
          </div>

          {/* Right side achievement cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-2">
            {achievements.map(({ icon: Icon, ...a }) => (
              <div
                key={a.title}
                className={`${a.color} ${a.rotate} rounded-2xl border-comic-thick p-5 shadow-comic transition-transform hover:-translate-y-1 hover:rotate-0 ${
                  a.color === "bg-comic-purple" ? "text-white" : ""
                }`}
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border-comic bg-card text-foreground shadow-comic-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <h4 className="text-lg font-extrabold leading-tight">{a.title}</h4>
                <p className="mt-1 text-sm font-medium opacity-90">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
