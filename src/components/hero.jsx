import React, { useState, useEffect, useRef } from 'react';
import { useTypewriter, Cursor } from 'react-simple-typewriter';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HyperText from "@/components/magicui/hyper-text";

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

    // GSAP animation setup
    gsap.fromTo(heroElement, 
      { x: 0 ,opacity:1}, // Initial position
      {
        x: '-300%',opacity:.2,
        
        scrollTrigger: {
          trigger: heroElement,
          start: 'top top', // When top of hero hits the top of the viewport
          end: 'bottom top', // When bottom of hero hits the top of the viewport
         
           // For debugging; can remove later
        },
      }
    );
  }, []);

  return (
    <div className="hero-container" >
      <span ref={heroRef}>
        <p>Hello!</p>
        <p>My name is</p>
        <HyperText
          className="text-2xl font-bold text-black dark:text-white hypertext"
          text="Srinivash R.T"
        />
        <p className="herotype">
          {text}
          <Cursor cursorStyle="|" />
        </p>
        <button className="contact">
          Let's Talk
        </button>
      </span>
    </div>
  );
};

export default Hero;
