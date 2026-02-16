import { useEffect, useRef } from 'react'

export function useFadeIn() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    const el = ref.current
    if (el) {
      const targets = el.querySelectorAll('.fade-in-section')
      targets.forEach((target) => observer.observe(target))

      // Handle anchor navigation or already-visible sections on mount
      const revealVisible = () => {
        targets.forEach((target) => {
          const rect = target.getBoundingClientRect()
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            target.classList.add('visible')
          }
        })
      }

      // Check immediately, after a frame, and after a short delay to catch anchor scroll
      revealVisible()
      requestAnimationFrame(revealVisible)
      const timer = setTimeout(revealVisible, 100)

      return () => {
        clearTimeout(timer)
        targets.forEach((target) => observer.unobserve(target))
      }
    }
  }, [])

  return ref
}
