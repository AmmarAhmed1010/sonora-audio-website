import { useLayoutEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useExperienceMotion(root) {
  useLayoutEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let lenis
    let tick
    let handleClick

    function stop() {
      if (!lenis) return
      window.removeEventListener('click', handleClick)
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenis = null
    }

    function syncPreference() {
      stop()
      if (preference.matches) return

      lenis = new Lenis({
        autoRaf: false,
        lerp: 0.075,
        smoothWheel: true,
        syncTouch: false,
        anchors: false,
      })
      lenis.on('scroll', ScrollTrigger.update)
      tick = time => lenis?.raf(time * 1000)
      gsap.ticker.add(tick)

      handleClick = event => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        const link = event.target instanceof Element ? event.target.closest('a[href]') : null
        if (!link || link.target || link.hasAttribute('download')) return
        const url = new URL(link.href, window.location.href)
        if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return
        let id
        try { id = decodeURIComponent(url.hash.slice(1)) } catch { return }
        const target = document.getElementById(id)
        if (!target) return
        event.preventDefault()
        if (location.hash !== url.hash) history.pushState(null, '', url.hash)
        lenis.scrollTo(target, {
          onComplete: () => target.focus({ preventScroll: true }),
        })
      }
      window.addEventListener('click', handleClick)
    }

    syncPreference()
    preference.addEventListener('change', syncPreference)
    return () => {
      preference.removeEventListener('change', syncPreference)
      stop()
    }
  }, [])

  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const context = gsap.context(() => {
        gsap.from('.hero-copy > .model-label, .hero-copy > h1, .hero-copy > p, .hero-actions', {
          y: 16, opacity: 0, duration: 0.75, stagger: 0.075, ease: 'power2.out',
        })
        gsap.from('.hero-product', {
          y: 24, rotation: -13, opacity: 0, duration: 1.1, ease: 'power2.out',
        })

        gsap.utils.toArray('.sound-grid .section-copy, .anc-heading, .finishes-grid .section-copy, .specs-section .page-width').forEach(element => {
          gsap.from(element, {
            y: 20, opacity: 0, duration: 0.7, ease: 'power2.out',
            scrollTrigger: { trigger: element, start: 'top 92%', once: true },
          })
        })
        gsap.fromTo('.detail-visual img', { y: -18 }, {
          y: 18, ease: 'none',
          scrollTrigger: { trigger: '.detail-visual', start: 'top bottom', end: 'bottom top', scrub: 1 },
        })
      }, root.current)
      return () => context.revert()
    })
    return () => media.revert()
  }, [root])
}
