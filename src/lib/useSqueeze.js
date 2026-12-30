import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

// Scroll-linked: the two outer cards press in on the three middle cards while the
// row is ~35% on screen, and release them fully once the row is in view.
export default function useSqueeze(ref) {
  useGSAP(() => {
    // one row only above 991px (cards stack below that)
    gsap.matchMedia().add('(min-width: 992px) and (prefers-reduced-motion: no-preference)', () => {
      const row = ref.current
      const cards = [...row.children]
      const [left, ...rest] = cards
      const right = rest.pop()
      const middle = rest
      const start = () => middle[0].offsetLeft
      const end = () => middle[2].offsetLeft + middle[2].offsetWidth
      const push = () => (end() - start()) * 0.17
      const scale = () => 1 - (2 * push()) / (end() - start())
      const toCentre = (el) => ((start() + end()) / 2 - (el.offsetLeft + el.offsetWidth / 2)) * (1 - scale())

      gsap.set([left, right], { position: 'relative', zIndex: 2 })
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: row, start: 'top 65%', end: 'center 50%', scrub: 0.4, invalidateOnRefresh: true },
      })
        .fromTo(left, { x: push }, { x: 0 }, 0)
        .fromTo(right, { x: () => -push() }, { x: 0 }, 0)
        .fromTo(middle, { x: (i, el) => toCentre(el), scale, transformOrigin: '50% 50%' }, { x: 0, scale: 1 }, 0)

      // lazy images change card sizes after mount, so measure again when they do
      const observer = new ResizeObserver(() => ScrollTrigger.refresh())
      cards.forEach((card) => observer.observe(card))
      return () => observer.disconnect()
    })
  }, { scope: ref })
}
