import { Code2, Cpu, Server, Database, Sparkles, BookOpen, Wrench, Brain } from "lucide-react"

const skillGroups = [
  {
    title: "Languages",
    icon: Code2,
    items: ["Python", "C++", "Rust", "JavaScript", "Java", "C"],
    color: "bg-comic-yellow",
    rotate: "-rotate-2",
  },
  {
    title: "ML / AI",
    icon: Brain,
    items: ["PyTorch", "TensorFlow", "Transformers", "LangChain", "LangGraph", "Scikit-learn"],
    color: "bg-comic-pink",
    rotate: "rotate-1",
    textWhite: true,
  },
  {
    title: "Backend",
    icon: Server,
    items: ["FastAPI", "Node.js", "Express", "Docker"],
    color: "bg-comic-blue",
    rotate: "rotate-2",
  },
  {
    title: "Databases",
    icon: Database,
    items: ["PostgreSQL", "MongoDB", "SQL"],
    color: "bg-comic-green",
    rotate: "-rotate-1",
  },
  {
    title: "AI Techniques",
    icon: Sparkles,
    items: ["LLMs", "RAG", "NLP", "Computer Vision", "Speech AI", "GANs"],
    color: "bg-comic-orange",
    rotate: "rotate-1",
  },
  {
    title: "CS Fundamentals",
    icon: BookOpen,
    items: ["OS", "DBMS", "Networking", "DSA"],
    color: "bg-comic-purple",
    rotate: "-rotate-2",
    textWhite: true,
  },
  {
    title: "Tools",
    icon: Wrench,
    items: ["Git", "GitHub", "AWS", "Jupyter", "Linux"],
    color: "bg-comic-cyan",
    rotate: "rotate-2",
  },
  {
    title: "AI Tools",
    icon: Cpu,
    items: ["OpenAI API", "Whisper", "HuggingFace", "Vercel AI SDK"],
    color: "bg-card",
    rotate: "-rotate-1",
  },
]

export function Skills() {
  return (
    <section id="skills" className="relative px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col items-start gap-2">
          <span className="font-script text-2xl text-comic-blue sm:text-3xl">
            My toolkit for building intelligent systems ⚡
          </span>
          <h2 className="inline-block rotate-1 rounded-xl border-comic-thick bg-comic-green px-4 py-2 text-3xl font-extrabold tracking-tight shadow-comic sm:text-4xl md:text-5xl">
            SKILLS
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map(({ icon: Icon, ...g }) => (
            <div
              key={g.title}
              className={`${g.color} ${g.rotate} rounded-2xl border-comic-thick p-5 shadow-comic transition-transform hover:-translate-y-1 hover:rotate-0 ${
                g.textWhite ? "text-white" : ""
              }`}
            >
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border-comic bg-card text-foreground shadow-comic-sm">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-extrabold uppercase tracking-tight">{g.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <li
                    key={it}
                    className="rounded-md border-comic bg-card px-2 py-1 text-xs font-bold text-foreground shadow-comic-sm"
                  >
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
