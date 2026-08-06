"use client"

import { useEffect, useState } from "react"
import { Download, Github, Linkedin, Package, Menu, X, Twitter } from "lucide-react"

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
]

const navColors = [
  "bg-comic-yellow",
  "bg-comic-pink",
  "bg-comic-blue",
  "bg-comic-green",
  "bg-comic-orange",
  "bg-comic-cyan",
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <nav
          className={`flex items-center justify-between gap-3 rounded-2xl border-comic-thick bg-card px-3 py-2 sm:px-4 ${
            scrolled ? "shadow-comic-sm" : "shadow-comic"
          }`}
        >
          {/* Logo */}
          <a
            href="#home"
            className="group flex items-center gap-2 rounded-lg border-comic bg-comic-yellow px-3 py-1.5 shadow-comic-sm transition-transform hover:-translate-y-0.5"
          >
            <span className="text-lg font-extrabold tracking-tight">Bhavesh.B</span>
          </a>

          {/* Desktop nav */}
          <ul className="hidden items-center gap-2 lg:flex">
            {navItems.map((item, i) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`rounded-lg border-comic px-3 py-1.5 text-sm font-bold ${navColors[i % navColors.length]} shadow-comic-sm transition-transform hover:-translate-y-0.5 hover:rotate-[-2deg]`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/BhaveshBhardwaj"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hidden h-9 w-9 items-center justify-center rounded-lg border-comic bg-card shadow-comic-sm transition-transform hover:-translate-y-0.5 sm:flex"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/bhaveshbhardwaj7/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hidden h-9 w-9 items-center justify-center rounded-lg border-comic bg-comic-blue shadow-comic-sm transition-transform hover:-translate-y-0.5 sm:flex"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="https://www.npmjs.com/~bhaveshbhardwaj7"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="NPM"
              className="hidden h-9 w-9 items-center justify-center rounded-lg border-comic bg-comic-pink text-white shadow-comic-sm transition-transform hover:-translate-y-0.5 sm:flex"
            >
              <Package className="h-4 w-4" />
            </a>
            <a
              href="https://x.com/bitterbhavesh"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
              className="hidden h-9 w-9 items-center justify-center rounded-lg border-comic bg-foreground text-background shadow-comic-sm transition-transform hover:-translate-y-0.5 sm:flex"
            >
              <Twitter className="h-4 w-4" />
            </a>

            <a
              href="https://drive.google.com/file/d/1K9tmvig6UGD9b5gSEZq5U24H2Xcy_97S/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-lg border-comic bg-comic-yellow px-3 py-1.5 text-sm font-extrabold shadow-comic-sm transition-transform hover:-translate-y-0.5 md:inline-flex"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>

            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="flex h-9 w-9 items-center justify-center rounded-lg border-comic bg-card shadow-comic-sm lg:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {open && (
          <div className="mt-2 rounded-2xl border-comic-thick bg-card p-3 shadow-comic lg:hidden">
            <ul className="grid grid-cols-2 gap-2">
              {navItems.map((item, i) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg border-comic px-3 py-2 text-center text-sm font-bold ${navColors[i % navColors.length]} shadow-comic-sm`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 grid grid-cols-5 gap-2">
              <a
                href="https://drive.google.com/file/d/1K9tmvig6UGD9b5gSEZq5U24H2Xcy_97S/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-5 flex items-center justify-center gap-2 rounded-lg border-comic bg-comic-yellow px-3 py-2 text-sm font-extrabold shadow-comic-sm"
              >
                <Download className="h-4 w-4" /> View Resume
              </a>
              <a
                href="https://github.com/BhaveshBhardwaj"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center rounded-lg border-comic bg-card py-2 shadow-comic-sm"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/bhaveshbhardwaj7/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center rounded-lg border-comic bg-comic-blue py-2 shadow-comic-sm"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://www.npmjs.com/~bhaveshbhardwaj7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center rounded-lg border-comic bg-comic-pink py-2 text-white shadow-comic-sm"
                aria-label="NPM"
              >
                <Package className="h-4 w-4" />
              </a>
              <a
                href="https://x.com/bitterbhavesh"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center rounded-lg border-comic bg-foreground py-2 text-background shadow-comic-sm"
                aria-label="X (Twitter)"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="mailto:bhardwajbhavesh7@gmail.com"
                className="flex items-center justify-center rounded-lg border-comic bg-comic-green py-2 text-xs font-extrabold shadow-comic-sm"
              >
                Email
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
