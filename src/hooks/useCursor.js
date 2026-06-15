import { useEffect, useRef } from 'react'

export function useCursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const dot  = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let raf
    let mx = -100, my = -100
    let rx = -100, ry = -100

    const onMove = (e) => { mx = e.clientX; my = e.clientY }
    window.addEventListener('mousemove', onMove)

    const tick = () => {
      // dot follows instantly
      dot.style.left  = mx + 'px'
      dot.style.top   = my + 'px'
      // ring lerps (smooth lag)
      rx += (mx - rx) * 0.12
      ry += (my - ry) * 0.12
      ring.style.left = rx + 'px'
      ring.style.top  = ry + 'px'
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const addHover = () => ring.classList.add('hover')
    const rmHover  = () => ring.classList.remove('hover')

    const targets = () => document.querySelectorAll('a, button, [data-cursor-hover]')
    const attach  = () => targets().forEach(el => {
      el.addEventListener('mouseenter', addHover)
      el.addEventListener('mouseleave', rmHover)
    })
    attach()

    // re-attach on DOM changes (e.g. modal opens)
    const obs = new MutationObserver(attach)
    obs.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
      obs.disconnect()
    }
  }, [])

  return { dotRef, ringRef }
}
