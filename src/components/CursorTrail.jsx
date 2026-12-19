

import { useEffect, useRef } from "react"

const CursorTrail = () => {
  const ring = useRef(null)
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return
    let x = 0, y = 0, tx = 0, ty = 0, raf
    const move = (e) => { tx = e.clientX; ty = e.clientY; ring.current.style.opacity = 1 }
    const loop = () => {
      x += (tx - x) * 0.18
      y += (ty - y) * 0.18
      ring.current.style.transform = `translate(${x - 14}px, ${y - 14}px)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener("mousemove", move)
    loop()
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf) }
  }, [])
  return <div ref={ring} className="cursor-ring" />
}

export default CursorTrail