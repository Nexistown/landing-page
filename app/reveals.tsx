"use client"

import { useEffect } from "react"

export default function Reveals() {
  useEffect(() => {
    if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add("revealed")
        observer.unobserve(entry.target)
      }
    })

    const elements = document.querySelectorAll(
      ".section h2, .split > div > *, .grid article, footer .bar"
    )
    for (const element of elements) {
      // Keep content already visible on load or deep links in place.
      if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element)
    }
    return () => observer.disconnect()
  }, [])

  return null
}
