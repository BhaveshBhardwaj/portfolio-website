import { GraduationCap, BookOpenCheck } from "lucide-react"

export function Education() {
  return (
    <section id="education" className="relative px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col items-start gap-2">
          <span className="font-script text-2xl text-comic-green sm:text-3xl">
            Continuous learning 📚
          </span>
          <h2 className="inline-block rotate-1 rounded-xl border-comic-thick bg-comic-cyan px-4 py-2 text-3xl font-extrabold tracking-tight shadow-comic sm:text-4xl md:text-5xl">
            EDUCATION
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="-rotate-1 rounded-2xl border-comic-thick bg-comic-yellow p-6 shadow-comic">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border-comic bg-card shadow-comic-sm">
              <GraduationCap className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-extrabold leading-tight sm:text-2xl">
              Delhi Technological University
            </h3>
            <p className="mt-1 text-base font-bold">B.Tech, Computer Science &amp; Engineering</p>
            <p className="mt-1 text-sm font-semibold">July 2024 – July 2028</p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg border-comic bg-card px-3 py-1.5 text-sm font-extrabold shadow-comic-sm">
              CGPA: 8.91
            </div>
          </div>

          <div className="rotate-1 rounded-2xl border-comic-thick bg-comic-pink p-6 text-white shadow-comic">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border-comic bg-card text-foreground shadow-comic-sm">
              <BookOpenCheck className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-extrabold leading-tight sm:text-2xl">
              New Era Public School
            </h3>
            <p className="mt-1 text-base font-bold">Mayapuri, Delhi</p>
            <p className="mt-1 text-sm font-semibold opacity-90">2011 – 2023</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-lg border-comic bg-card px-3 py-1.5 text-sm font-extrabold text-foreground shadow-comic-sm">
                XII: 93.2%
              </span>
              <span className="rounded-lg border-comic bg-card px-3 py-1.5 text-sm font-extrabold text-foreground shadow-comic-sm">
                X: 92.6%
              </span>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-8 rounded-2xl border-comic-thick bg-card p-6 shadow-comic">
          <h3 className="text-lg font-extrabold uppercase tracking-tight sm:text-xl">
            Certifications
          </h3>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { t: "Machine Learning Specialization", s: "DeepLearning.AI", c: "bg-comic-blue" },
              { t: "Deep Learning Specialization", s: "DeepLearning.AI", c: "bg-comic-green" },
              { t: "GANs Specialization", s: "DeepLearning.AI", c: "bg-comic-orange" },
            ].map((c, i) => (
              <li
                key={c.t}
                className={`${c.c} ${i % 2 === 0 ? "-rotate-1" : "rotate-1"} rounded-xl border-comic p-4 shadow-comic-sm`}
              >
                <div className="text-sm font-extrabold leading-tight">{c.t}</div>
                <div className="mt-1 text-xs font-bold opacity-80">{c.s}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
