import { useEffect } from 'react'
import { animate, inView, stagger } from 'motion'

export function useReveal({ selector = '[data-reveal]', delay = 0, interval = 0.06 } = {}) {
  useEffect(() => {
    const stop = inView(selector, ({ target }) => {
      const keyframes = { opacity: [0, 1], transform: ['translateY(12px)', 'none'] }
      const options = { duration: 0.6, easing: 'ease-out', delay }
      animate(target, keyframes, options)
    }, { margin: '-10% 0px -10% 0px' })
    return () => stop()
  }, [selector, delay, interval])
}

export function revealChildren(parentSelector, childSelector = '[data-reveal-child]') {
  const controls = inView(parentSelector, ({ target }) => {
    const items = target.querySelectorAll(childSelector)
    animate(items, { opacity: [0, 1], transform: ['translateY(8px)', 'none'] }, { duration: 0.5, delay: stagger(0.06) })
  })
  return () => controls()
}




