import { Briefcase } from "lucide-react"

const items = [
  {
    role: "AI/ML Programmer Intern",
    company: "Lumania Pvt. Ltd.",
    duration: "Aug 2025 – Aug 2026",
    color: "bg-comic-pink",
    textWhite: true,
    rotate: "-rotate-1",
    bullets: [
      "Fine-tuned Swin Transformer V2-Tiny (~28M params) on 35.5k dermoscopic images across 71 disease classes.",
      "Built augmentation pipeline: normalization, random cropping, color jitter for lesion texture invariance.",
      "Training: AdamW, cosine LR scheduler, label smoothing — achieved ~91% top-1 validation accuracy.",
      "Worked across PyTorch pipelines, Vision Transformers, and AI systems engineering.",
    ],
    tags: ["PyTorch", "Vision Transformers", "Medical Imaging"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="relative px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col items-start gap-2">
          <span className="font-script text-2xl text-comic-orange sm:text-3xl">
            My journey so far 📍
          </span>
          <h2 className="inline-block -rotate-1 rounded-xl border-comic-thick bg-comic-orange px-4 py-2 text-3xl font-extrabold tracking-tight shadow-comic sm:text-4xl md:text-5xl">
            EXPERIENCE
          </h2>
        </div>

        <div className="space-y-8">
          {items.map((it) => (
            <div key={it.role} className="grid grid-cols-1 gap-5 lg:grid-cols-5">
              <div className="lg:col-span-2">
                <div className="rotate-[-1deg] rounded-2xl border-comic-thick bg-card p-5 shadow-comic">
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border-comic bg-comic-yellow shadow-comic-sm">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-extrabold leading-tight">{it.role}</h3>
                  <p className="mt-1 text-base font-bold">{it.company}</p>
                  <p className="mt-1 text-sm font-semibold text-foreground/70">{it.duration}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {it.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border-comic bg-comic-paper px-2 py-1 text-xs font-bold shadow-comic-sm"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div
                className={`${it.color} ${it.rotate} rounded-2xl border-comic-thick p-6 shadow-comic lg:col-span-3 ${
                  it.textWhite ? "text-white" : ""
                }`}
              >
                <ul className="space-y-2 text-sm font-semibold sm:text-base">
                  {it.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span aria-hidden>→</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
