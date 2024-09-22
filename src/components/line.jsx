import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register the plugin
gsap.registerPlugin(ScrollTrigger)

const Line = () => {
  const spanRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      spanRef.current, 
      { opacity: 0, scale: 0 },
      {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: spanRef.current,
          start: 'top 80%', // Adjust start point as needed
          toggleActions: 'play none ',
        },
      }
    )
  }, [])

  return (
    <div className='lineclass'>
      <span ref={spanRef}></span>
    </div>
  )
}

export default Line
