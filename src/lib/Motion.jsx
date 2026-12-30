import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)

// Targets follow the Webflow export: it hides headings until SplitText reveals
// them, and marks fade / slide / zoom start states inline. Timings are ours.
const SPLIT = '.hero-heading, .heading-title-wrap, .heading-title, .left-heading, .sub-text'
const FADE = [
  '.text-image', '.hero-subtext', '.hero-button', '.about-heading', '.about-big-text',
  '.about-big-image', '.corner-image', '.mission-button-wrap', '.paragraph-large',
  '.copyright-text-holder', '.quality-block', '.mission-text', '.faq-sub-text', '.faq-left-conetnt > .faq-ans-text',
].join()
const RISE = [
  '.blog-image-wrap', '.blog-title-wrap', '.contact-inner-holder', '.get-title-wraper',
  '.from-row-copy', '.contact-from > .form-text-wrap', '.form-button-wrap', '.client-wrap',
  '.about-section-title', '.two-layer-wrap', '.slider-wraper', '.services-page .slider-wrap',
  '.reason-image-wrap', '.reason-block', '.team-item', 
  '.visit-content-wrap', '.treatment-image-wrap', '.testimonials-slider', '.from-bg',
  '.faq-accordion', '.footer-left-block', '.footer-grid-content', '.footer-inner-contact',
].join()
const EASE = 'power3.out'
const START = 'top bottom'

function reveal(targets, from, duration) {
  if (!targets.length) return
  gsap.set(targets, from)
  ScrollTrigger.batch(targets, {
    start: START,
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration,
        ease: EASE,
        stagger: 0.08,
        overwrite: true,
        clearProps: 'opacity,transform',
      }),
  })
}

// Mounted after the page with key={pathname}, so the DOM exists and
// everything is reverted on route change.
export default function Motion({ instant }) {
  useGSAP(() => {
    // on page or language change, never hide anything already on screen
    const pick = (selector) =>
      gsap.utils
        .toArray(selector)
        .filter((el) => !instant || el.getBoundingClientRect().top >= window.innerHeight)

    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      pick(SPLIT).forEach((el) => {
        SplitText.create(el, {
          type: 'words,lines',
          mask: 'lines',
          linesClass: 'split-line',
          autoSplit: true,
          onSplit: (split) =>
            gsap.from(split.lines, {
              yPercent: 100,
              duration: 0.7,
              ease: EASE,
              stagger: 0.08,
              scrollTrigger: { trigger: el, start: START, once: true },
              onComplete: () => split.revert(),
            }),
        })
      })

      reveal(pick(FADE), { opacity: 0 }, 0.8)
      reveal(pick(RISE), { opacity: 0, y: 25 }, 0.6)

      pick('.quality-image').forEach((el) => {
        gsap.from(el, {
          scale: 1.5,
          filter: 'blur(10px)',
          duration: 1.2,
          ease: EASE,
          clearProps: 'transform,filter',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        })
      })

      pick('.footer-top-line').forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          transformOrigin: 'left',
          duration: 1,
          ease: EASE,
          scrollTrigger: { trigger: el, start: START, once: true },
        })
      })
    })
  })
  return null
}
