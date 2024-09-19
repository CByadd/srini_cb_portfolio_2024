import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

const ScrollAnimationComponent = () => {
  const containerRef = useRef(null);
  const maskRef = useRef(null);
  const sectionsRef = useRef([]);
  const textsRef = useRef([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const sections = sectionsRef.current;
    const mask = maskRef.current;

    let scrollTween = gsap.to(sections, {
      xPercent: -100 * (sections.length - 1),
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 1,
        end: '+=3000',
        markers: true,
      },
    });

    // Progress bar animation
    gsap.to(mask, {
      width: '100%',
      scrollTrigger: {
        trigger: '.wrapper',
        start: 'top left',
        scrub: 1,
      },
    });

    // Whizz around the sections
    sections.forEach((section, index) => {
      const text = textsRef.current[index];

      if (!text) return;

      gsap.from(text, {
        y: -130,
        opacity: 0,
        duration: 2,
        ease: 'elastic',
        stagger: 0.1,
        scrollTrigger: {
          trigger: section,
          containerAnimation: scrollTween,
          start: 'left center',
          markers: true,
        },
      });
    });
  }, []);

  return (
    <div className="wrapper">
      <div className="container scrollx" ref={containerRef}>
        <svg viewBox="0 0 900 10" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M9.89998 6C9.43671 8.28224 7.41896 10 5 10C2.23858 10 0 7.76142 0 5C0 2.23858 2.23858 0 5 0C7.41896 0 9.43671 1.71776 9.89998 4H445.1C445.563 1.71776 447.581 0 450 0C452.419 0 454.437 1.71776 454.9 4H890.1C890.563 1.71776 892.581 0 895 0C897.761 0 900 2.23858 900 5C900 7.76142 897.761 10 895 10C892.581 10 890.563 8.28224 890.1 6H454.9C454.437 8.28224 452.419 10 450 10C447.581 10 445.563 8.28224 445.1 6H9.89998Z"
            fill="#D9D9D9"
          />
          <mask
            id="mask0_0_1"
            style={{ maskType: 'alpha' }}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="900"
            height="10"
          >
            <path
              d="M9.89998 6C9.43671 8.28224 7.41896 10 5 10C2.23858 10 0 7.76142 0 5C0 2.23858 2.23858 0 5 0C7.41896 0 9.43671 1.71776 9.89998 4H445.1C445.563 1.71776 447.581 0 450 0C452.419 0 454.437 1.71776 454.9 4H890.1C890.563 1.71776 892.581 0 895 0C897.761 0 900 2.23858 900 5C900 7.76142 897.761 10 895 10C892.581 10 890.563 8.28224 890.1 6H454.9C454.437 8.28224 452.419 10 450 10C447.581 10 445.563 8.28224 445.1 6H9.89998Z"
              fill="#D9D9D9"
            />
          </mask>
          <g mask="url(#mask0_0_1)">
            <rect className="mask" ref={maskRef} y="-49" height="99" fill="black" />
          </g>
        </svg>

        {['sec1', 'sec2', 'sec3'].map((section, index) => (
          <section
            key={section}
            className={`sec${index + 1} pin`}
            ref={(el) => (sectionsRef.current[index] = el)}
          >
            <span className="anim" ref={(el) => (textsRef.current[index] = el)}>
              Advanced
            </span>
            <h1 className="anim">Signify Elegance</h1>
            <div className="col anim">
              <p>
                Lorem ipsum dolor sit amet consectetur. Egestas euismod nec sit sed massa turpis in.
                Sit praesent arcu leo lectus pellentesque. Ornare elit orci morbi volutpat. Ut
                fermentum lorem morbi quis risus amet urna. Urna egestas lorem.
              </p>
              <p>
                Lorem ipsum dolor sit amet consectetur. Egestas euismod nec sit sed massa turpis in.
                Sit praesent arcu leo lectus pellentesque. Ornare elit orci morbi volutpat. Ut
                fermentum lorem morbi quis risus amet urna. Urna egestas lorem.
              </p>
            </div>
          </section>
        ))}
      </div>

      <section style={{ backgroundColor: 'lightblue' }}></section>
    </div>
  );
};

export default ScrollAnimationComponent;
