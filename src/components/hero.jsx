import React, { useState, useEffect, useRef } from 'react';
import { useTypewriter, Cursor } from 'react-simple-typewriter';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HyperText from "@/components/magicui/hyper-text";
import { BackgroundBeams } from "./ui/background-beams";


gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const [text] = useTypewriter({
    words: ['I am a Web Developer', 'I am a 3D Modeler', 'I am a 3D Animator'],
    loop: Infinity,
    typeSpeed: 70,
    deleteSpeed: 50,
    delaySpeed: 1000,
  });

  

  const heroRef = useRef(null);

  useEffect(() => {
    const heroElement = heroRef.current;

    // GSAP animation setup with ScrollTrigger
    gsap.fromTo(heroElement, 
      { x: 0, opacity: 1 }, // Initial position
      {
        x: '-300%', 
        opacity: 0.2,
        scrollTrigger: {
          trigger: heroElement,
          start: 'top top', // When top of hero hits the top of the viewport
          end: 'bottom top', // When bottom of hero hits the top of the viewport
          scrub: true, // This makes the animation sync with the scroll position
           // For debugging; can remove later
        },
      }
    );
  }, []);

  return (
    <div className="hero-container">
      <BackgroundBeams className='bbhero'/>
      <span ref={heroRef}>
        <p>Hello!</p>
        <p>My name is</p>
        <HyperText
          className="text-2xl font-bold text-black dark:text-white hypertext"
          text="Srinivash R.T"
          duration={1}
        />
        <p className="herotype">
          {text}
          <Cursor cursorStyle="|" />
        </p>
        {/* <button className="contact">
          Let's Talk
        </button> */}
      </span>
      <img  className='heroimg' src="https://res.cloudinary.com/dvmuf6jfj/image/upload/v1726769514/Portfolio/hero-img.5463425d5b5b08b6dffc266bbd805012_1_ik55cl.png" alt="img" />
      
    </div>
  );
};

export default Hero;
