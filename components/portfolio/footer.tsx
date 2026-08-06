import { Github, Linkedin, Package, Mail, Heart, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative mt-10 px-4 pb-10">
      <div className="mx-auto max-w-6xl">
        {/* Animated divider with shapes */}
        <div className="relative mb-8 flex items-center justify-center">
          <div className="h-1 w-full bg-foreground" />
          <div className="absolute flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-md border-comic bg-comic-yellow shadow-comic-sm animate-float-medium">
              ★
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-comic bg-comic-pink text-white shadow-comic-sm animate-float-slow">
              ✦
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-md border-comic bg-comic-blue shadow-comic-sm animate-float-medium">
              ◆
            </span>
          </div>
        </div>

        <div className="rounded-2xl border-comic-thick bg-card p-6 shadow-comic">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <a
                href="#home"
                className="inline-block -rotate-2 rounded-lg border-comic bg-comic-yellow px-3 py-1.5 text-lg font-extrabold shadow-comic-sm"
              >
                Bhavesh.B
              </a>
              <p className="mt-3 max-w-md text-sm font-medium text-foreground/80">
                ML Engineer &amp; Software Builder. Crafting intelligent systems and shipping
                open-source tools from Delhi, India.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href="https://github.com/BhaveshBhardwaj"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-lg border-comic bg-card shadow-comic-sm transition-transform hover:-translate-y-0.5"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/bhaveshbhardwaj7/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-lg border-comic bg-comic-blue shadow-comic-sm transition-transform hover:-translate-y-0.5"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://www.npmjs.com/~bhaveshbhardwaj7"
                target="_blank"
                rel="noreferrer"
                aria-label="NPM"
                className="flex h-10 w-10 items-center justify-center rounded-lg border-comic bg-comic-pink text-white shadow-comic-sm transition-transform hover:-translate-y-0.5"
              >
                <Package className="h-4 w-4" />
              </a>
              <a
                href="https://x.com/bitterbhavesh"
                target="_blank"
                rel="noreferrer"
                aria-label="X (Twitter)"
                className="flex h-10 w-10 items-center justify-center rounded-lg border-comic bg-foreground text-background shadow-comic-sm transition-transform hover:-translate-y-0.5"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="mailto:bhardwajbhavesh7@gmail.com"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-lg border-comic bg-comic-green shadow-comic-sm transition-transform hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t-2 border-foreground/20 pt-4 text-xs font-bold sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Bhavesh Bhardwaj. All rights reserved.</p>
            <p className="inline-flex items-center gap-1">
              Built with <Heart className="h-3 w-3 fill-comic-pink text-comic-pink" /> &amp; lots of
              shadows.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
