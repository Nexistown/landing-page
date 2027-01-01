"use client"

import { useEffect } from "react"

export default function Reveals() {
  useEffect(() => {
    if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const pending = new Set<Element>()
    const reveal = (element: Element) => {
      element.classList.replace("pending", "revealed")
      pending.delete(element)
      observer.unobserve(element)
    }

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) reveal(entry.target)
    }, { rootMargin: "0px 0px -20% 0px" })

    // The last elements may never climb past the 20% line on tall screens,
    // so reaching the footer reveals everything left.
    const footer = document.querySelector("footer .bar")
    const footerObserver = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      pending.forEach(reveal)
      footerObserver.disconnect()
    })

    const elements = document.querySelectorAll(
      ".section h2, .split > div > *, .grid article, footer .bar"
    )
    for (const element of elements) {
      // Keep content already visible on load or deep links in place.
      if (element.getBoundingClientRect().top < window.innerHeight) continue
      element.classList.add("pending")
      pending.add(element)
      if (element !== footer) observer.observe(element)
    }
    if (footer) footerObserver.observe(footer)

    return () => {
      observer.disconnect()
      footerObserver.disconnect()
      pending.forEach(element => element.classList.remove("pending"))
    }
  }, [])

  return null
}
