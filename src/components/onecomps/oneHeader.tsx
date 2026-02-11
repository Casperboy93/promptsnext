"use client"
import Link from "next/link"
import { useState } from "react"

export default function OneHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-[120] h-16 px-6 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#6ee7b7] to-[#3b82f6] grid place-items-center text-black font-bold">O</span>
        <Link href="/designOne" className="font-bold tracking-tight">Prompts One</Link>
      </div>
      <nav className={`transition-all ${open ? "opacity-100" : "opacity-90"}`}>
        <div className="hidden sm:flex items-center gap-6">
          <Link className="nav-link" href="/">Home</Link>
          <Link className="nav-link" href="/generator">Generator</Link>
          <Link className="nav-link" href="/gallery">Gallery</Link>
        </div>
        <button className="burger-btn sm:hidden" aria-label="Toggle menu" onClick={() => setOpen(v => !v)}>
          <div className={`burger-lines ${open ? "is-open" : ""}`}>
            <span />
            <span />
            <span />
          </div>
        </button>
        {open && (
          <div className="absolute top-16 right-4 glass rounded-xl border border-white/10 p-4 grid gap-3">
            <Link className="nav-link" href="/" onClick={() => setOpen(false)}>Home</Link>
            <Link className="nav-link" href="/generator" onClick={() => setOpen(false)}>Generator</Link>
            <Link className="nav-link" href="/gallery" onClick={() => setOpen(false)}>Gallery</Link>
          </div>
        )}
      </nav>
    </header>
  )
}

