import { Mail, Github, Linkedin, Package, MapPin, Phone, Twitter } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="relative px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col items-start gap-2">
          <span className="font-script text-2xl text-comic-blue sm:text-3xl">
            Open to collaborations &amp; opportunities ✦
          </span>
          <h2 className="inline-block -rotate-1 rounded-xl border-comic-thick bg-comic-yellow px-4 py-2 text-3xl font-extrabold leading-tight tracking-tight shadow-comic sm:text-4xl md:text-5xl">
            LET&apos;S BUILD SOMETHING AMAZING
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <div className="rotate-[-0.5deg] rounded-2xl border-comic-thick bg-card p-6 shadow-comic lg:col-span-3">
            <h3 className="text-2xl font-extrabold leading-tight sm:text-3xl">
              Got an idea? Let&apos;s ship it.
            </h3>
            <p className="mt-2 text-base font-medium leading-relaxed text-foreground/85 sm:text-lg">
              Whether it&apos;s an AI product, a backend system, an open-source package, or a
              research-flavored experiment — I&apos;m always up for building things that matter.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href="mailto:bhardwajbhavesh7@gmail.com"
                className="flex items-center gap-3 rounded-xl border-comic bg-comic-yellow p-3 shadow-comic-sm transition-transform hover:-translate-y-0.5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border-comic bg-card shadow-comic-sm">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider opacity-70">
                    Email
                  </div>
                  <div className="text-sm font-extrabold">bhardwajbhavesh7@gmail.com</div>
                </div>
              </a>

              <a
                href="tel:+918851387078"
                className="flex items-center gap-3 rounded-xl border-comic bg-comic-green p-3 shadow-comic-sm transition-transform hover:-translate-y-0.5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border-comic bg-card shadow-comic-sm">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider opacity-70">
                    Phone
                  </div>
                  <div className="text-sm font-extrabold">+91 88513 87078</div>
                </div>
              </a>

              <div className="flex items-center gap-3 rounded-xl border-comic bg-comic-cyan p-3 shadow-comic-sm sm:col-span-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border-comic bg-card shadow-comic-sm">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider opacity-70">
                    Location
                  </div>
                  <div className="text-sm font-extrabold">Delhi, India</div>
                </div>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-2">
            <a
              href="mailto:bhardwajbhavesh7@gmail.com"
              className="flex flex-col items-start justify-between rounded-2xl border-comic-thick bg-comic-pink p-5 text-white shadow-comic transition-transform hover:-translate-y-1 hover:rotate-[-2deg]"
            >
              <Mail className="h-6 w-6" />
              <span className="mt-6 text-lg font-extrabold leading-tight">Email Me</span>
            </a>
            <a
              href="https://github.com/BhaveshBhardwaj"
              target="_blank"
              rel="noreferrer"
              className="flex flex-col items-start justify-between rounded-2xl border-comic-thick bg-card p-5 shadow-comic transition-transform hover:-translate-y-1 hover:rotate-[2deg]"
            >
              <Github className="h-6 w-6" />
              <span className="mt-6 text-lg font-extrabold leading-tight">GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/bhaveshbhardwaj7/"
              target="_blank"
              rel="noreferrer"
              className="flex flex-col items-start justify-between rounded-2xl border-comic-thick bg-comic-blue p-5 shadow-comic transition-transform hover:-translate-y-1 hover:rotate-[-1deg]"
            >
              <Linkedin className="h-6 w-6" />
              <span className="mt-6 text-lg font-extrabold leading-tight">LinkedIn</span>
            </a>
            <a
              href="https://www.npmjs.com/~bhaveshbhardwaj7"
              target="_blank"
              rel="noreferrer"
              className="flex flex-col items-start justify-between rounded-2xl border-comic-thick bg-comic-orange p-5 shadow-comic transition-transform hover:-translate-y-1 hover:rotate-[1deg]"
            >
              <Package className="h-6 w-6" />
              <span className="mt-6 text-lg font-extrabold leading-tight">NPM</span>
            </a>
            <a
              href="https://x.com/bitterbhavesh"
              target="_blank"
              rel="noreferrer"
              className="flex flex-col items-start justify-between rounded-2xl border-comic-thick bg-foreground p-5 text-background shadow-comic transition-transform hover:-translate-y-1 hover:rotate-[-1deg]"
            >
              <Twitter className="h-6 w-6" />
              <span className="mt-6 text-lg font-extrabold leading-tight">X / Twitter</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
