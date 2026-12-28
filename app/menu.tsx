"use client"

import { useState } from "react"

export default function Menu() {
  const [open, setOpen] = useState(false)
  return <div className="navigation" onKeyDown={event => {
    if (event.key === "Escape") {
      setOpen(false)
      event.currentTarget.querySelector("button")?.focus()
    }
  }}>
    <button aria-label="Menu" aria-controls="links" aria-expanded={open} onClick={()=>setOpen(!open)}>
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
        <use href={open ? "/icons.svg#i-close" : "/icons.svg#i-menu"}/>
      </svg>
    </button>
    <nav id="links" data-open={open} onClick={()=>setOpen(false)}><a href="#inicio">Início</a><a href="#sobre">A Nexistown</a><a href="#valores">Valores</a><a href="#manifesto">Manifesto</a></nav>
  </div>
}
