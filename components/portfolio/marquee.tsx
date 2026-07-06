const items = [
  "AI ENGINEER",
  "ML DEVELOPER",
  "OPEN SOURCE BUILDER",
  "BACKEND ENGINEER",
  "SYSTEMS THINKER",
  "NPM PACKAGE CREATOR",
  "PYTORCH",
  "TRANSFORMERS",
  "RUST",
  "RAG SYSTEMS",
]

export function Marquee() {
  const loop = [...items, ...items]
  return (
    <div className="relative overflow-hidden border-y-4 border-foreground bg-foreground text-background">
      <div className="flex w-max animate-marquee whitespace-nowrap py-3">
        {loop.map((t, i) => (
          <span key={i} className="mx-6 flex items-center gap-6 text-sm font-extrabold tracking-[0.2em] sm:text-base">
            <span aria-hidden className="text-comic-yellow">
              ✦
            </span>
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}
