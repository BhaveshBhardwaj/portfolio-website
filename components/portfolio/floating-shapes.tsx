"use client"

type Shape = {
  className: string
  style: React.CSSProperties
  type: "square" | "circle" | "triangle" | "star" | "plus"
  color: string
}

const shapes: Shape[] = [
  {
    type: "square",
    color: "var(--comic-yellow)",
    className: "animate-float-slow",
    style: { top: "8%", left: "4%", width: 56, height: 56, transform: "rotate(12deg)" },
  },
  {
    type: "circle",
    color: "var(--comic-pink)",
    className: "animate-float-medium",
    style: { top: "22%", right: "6%", width: 64, height: 64 },
  },
  {
    type: "plus",
    color: "var(--comic-blue)",
    className: "animate-spin-slow",
    style: { top: "48%", left: "3%", width: 48, height: 48 },
  },
  {
    type: "square",
    color: "var(--comic-green)",
    className: "animate-float-slow",
    style: { top: "62%", right: "10%", width: 44, height: 44, transform: "rotate(-18deg)" },
  },
  {
    type: "triangle",
    color: "var(--comic-orange)",
    className: "animate-float-medium",
    style: { top: "78%", left: "8%", width: 56, height: 56 },
  },
  {
    type: "star",
    color: "var(--comic-purple)",
    className: "animate-spin-slow",
    style: { top: "35%", left: "48%", width: 40, height: 40 },
  },
  {
    type: "circle",
    color: "var(--comic-cyan)",
    className: "animate-float-slow",
    style: { top: "88%", right: "30%", width: 36, height: 36 },
  },
]

function ShapeSVG({ type, color }: { type: Shape["type"]; color: string }) {
  const stroke = "#0a0a0a"
  const sw = 4
  switch (type) {
    case "square":
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="6" y="6" width="88" height="88" fill={color} stroke={stroke} strokeWidth={sw} />
        </svg>
      )
    case "circle":
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="44" fill={color} stroke={stroke} strokeWidth={sw} />
        </svg>
      )
    case "triangle":
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="50,8 92,90 8,90" fill={color} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
        </svg>
      )
    case "star":
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon
            points="50,6 61,38 95,38 67,58 78,92 50,72 22,92 33,58 5,38 39,38"
            fill={color}
            stroke={stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
        </svg>
      )
    case "plus":
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path
            d="M40 6 H60 V40 H94 V60 H60 V94 H40 V60 H6 V40 H40 Z"
            fill={color}
            stroke={stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
        </svg>
      )
  }
}

export function FloatingShapes() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {shapes.map((s, i) => (
        <div key={i} className={`absolute ${s.className}`} style={s.style}>
          <ShapeSVG type={s.type} color={s.color} />
        </div>
      ))}
    </div>
  )
}
