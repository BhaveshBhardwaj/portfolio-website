import { Github, Star, GitFork } from "lucide-react"

type Repo = {
  name: string
  description: string
  tags: string[]
  color: string
  rotate: string
  textWhite?: boolean
}

const repos: Repo[] = [
  {
    name: "Drop-Secure",
    description: "Peer to Peer (P2P) seamless data/file transfer (NO size limits).",
    tags: ["P2P", "Networking"],
    color: "bg-comic-purple",
    textWhite: true,
    rotate: "rotate-2",
  },
  {
    name: "Precedent",
    description: "AIOps with graph memory to instantly root cause and fix outages.",
    tags: ["AIOps", "Graph Memory"],
    color: "bg-comic-cyan",
    rotate: "-rotate-2",
  },
  {
    name: "ats-score",
    description: "Evaluates and scores resumes against job descriptions for ATS.",
    tags: ["NLP", "Resume Scoring"],
    color: "bg-comic-orange",
    rotate: "rotate-1",
  },
  {
    name: "SAR_TO_EO_CYCLEGAN",
    description: "CycleGAN for cross-modal SAR → EO satellite image translation.",
    tags: ["PyTorch", "GANs", "Remote Sensing"],
    color: "bg-comic-yellow",
    rotate: "-rotate-2",
  },
  {
    name: "medical_decision",
    description: "Decision support pipeline for medical imaging tasks.",
    tags: ["PyTorch", "Medical AI"],
    color: "bg-comic-pink",
    textWhite: true,
    rotate: "rotate-1",
  },
  {
    name: "gita_bot",
    description: "Rust-based RAG assistant grounded in the Bhagavad Gita.",
    tags: ["Rust", "RAG", "LLMs"],
    color: "bg-comic-blue",
    rotate: "rotate-2",
  },
  {
    name: "lie-detector",
    description: "Multimodal signal analysis for deception detection.",
    tags: ["ML", "Signals"],
    color: "bg-comic-green",
    rotate: "-rotate-1",
  },
  {
    name: "btc-rl-trader",
    description: "Reinforcement learning Bitcoin trading agent.",
    tags: ["RL", "Python", "Gymnasium"],
    color: "bg-comic-orange",
    rotate: "rotate-1",
  },
  {
    name: "CertifyAI",
    description: "AI tooling around document certification workflows.",
    tags: ["AI", "Backend"],
    color: "bg-comic-purple",
    textWhite: true,
    rotate: "-rotate-2",
  },
  {
    name: "comply",
    description: "Compliance & policy automation tool.",
    tags: ["Backend", "Automation"],
    color: "bg-comic-cyan",
    rotate: "rotate-2",
  },
  {
    name: "Rural_Job_recommender",
    description: "Job recommendation engine focused on rural opportunities.",
    tags: ["NLP", "Recsys"],
    color: "bg-card",
    rotate: "-rotate-1",
  },
  {
    name: "Footfall-Intelligence-Platform",
    description: "Footfall analytics & intelligence dashboard.",
    tags: ["Analytics", "Backend"],
    color: "bg-comic-yellow",
    rotate: "rotate-1",
  },
  {
    name: "Research-Report-Generator",
    description: "LLM-powered research report generator.",
    tags: ["LLMs", "RAG"],
    color: "bg-comic-pink",
    textWhite: true,
    rotate: "-rotate-2",
  },
  {
    name: "NAMASTE-TO-ICD-11",
    description: "Mapping NAMASTE codes to ICD-11 with AI assistance.",
    tags: ["NLP", "Healthcare"],
    color: "bg-comic-blue",
    rotate: "rotate-2",
  },
  {
    name: "Dense-image-Object-detection",
    description: "Object detection pipelines for dense scenes.",
    tags: ["CV", "PyTorch"],
    color: "bg-comic-green",
    rotate: "-rotate-1",
  },
]

export function GithubSection() {
  return (
    <section id="github" className="relative px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col items-start gap-2">
          <span className="font-script text-2xl text-comic-purple sm:text-3xl">
            Building in public &amp; shipping real systems 🚀
          </span>
          <h2 className="inline-block rotate-1 rounded-xl border-comic-thick bg-comic-blue px-4 py-2 text-3xl font-extrabold tracking-tight shadow-comic sm:text-4xl md:text-5xl">
            OPEN SOURCE &amp; GITHUB
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((r) => (
            <a
              key={r.name}
              href={`https://github.com/BhaveshBhardwaj/${r.name}`}
              target="_blank"
              rel="noreferrer"
              className={`${r.color} ${r.rotate} group flex flex-col rounded-2xl border-comic-thick p-5 shadow-comic transition-transform hover:-translate-y-1 hover:rotate-0 ${
                r.textWhite ? "text-white" : ""
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border-comic bg-card text-foreground shadow-comic-sm">
                  <Github className="h-4 w-4" />
                </div>
                <div className="flex gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md border-comic bg-card px-2 py-0.5 text-xs font-bold text-foreground shadow-comic-sm">
                    <Star className="h-3 w-3" />
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md border-comic bg-card px-2 py-0.5 text-xs font-bold text-foreground shadow-comic-sm">
                    <GitFork className="h-3 w-3" />
                  </span>
                </div>
              </div>
              <h3 className="break-words text-base font-extrabold leading-tight sm:text-lg">
                {r.name}
              </h3>
              <p className="mt-1 text-sm font-medium opacity-90">{r.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {r.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border-comic bg-card px-2 py-0.5 text-xs font-bold text-foreground shadow-comic-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
