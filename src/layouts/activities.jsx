import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Line from '../components/line';

gsap.registerPlugin(ScrollTrigger);

const Activities = () => {
  const imgRefs = useRef([]);
  const boxRefs = useRef([]);
  const actCont2Refs = useRef([]);
  const actCont1PRef = useRef(null); // Ref for the <p> element in act_cont1

  useEffect(() => {
    // Animations for act_cont1 elements
    imgRefs.current.forEach((img, i) => {
      const directions = [
        { x: '110%', y: '0%' },  // Slide right
        { x: '-110%', y: '0%' }, // Slide left
        { x: '0%', y: '110%' },  // Slide down
        { x: '0%', y: '-110%' }  // Slide up
      ];
      const direction = directions[i % directions.length]; // Cycle through directions

      gsap.fromTo(boxRefs.current[i], 
        { x: 0, y: 0 }, // Starting position
        {
          x: direction.x, // Apply custom direction
          y: direction.y, 
          duration: 1, 
          ease: 'power2.out',
          scrollTrigger: {
            trigger: img,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(img, 
        { y: 50, opacity: 0 }, // Start with image slightly below and transparent
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power2.out',
          delay: 0.5, // Delay for smooth entrance after box slides out
          scrollTrigger: {
            trigger: img,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    // Animations for act_cont2 elements
    actCont2Refs.current.forEach((el, i) => {
      if (el) {
        const textElements = el.querySelectorAll('p'); // Select all <p> elements
        const images = el.querySelectorAll('img'); // Select all <img> elements

        textElements.forEach((text, j) => {
          gsap.fromTo(text, 
            { opacity: 0, y: 50 }, // Starting opacity and position
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: text,
                start: 'top 60%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });

        images.forEach((image) => {
          gsap.fromTo(image, 
            { opacity: 0, y: 50 }, // Starting opacity and position
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: image,
                start: 'top 60%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });
      }
    });

    // Fade-in and slide-up animation for the <p> element in act_cont1
    gsap.fromTo(actCont1PRef.current, 
      { opacity: 0, y: 50 }, // Start with transparent and below
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: actCont1PRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, []);

  return (
    <div className="activities_main_con">
      <div className="act_cont1">
        <p ref={actCont1PRef}>
          Insight CB is a modern quiz app developed using a tech stack that includes Electron, React, Node.js, Express, and Socket.io, designed to deliver a smooth, professional user experience.
        </p>
        <span>
          <div className="act_vertical">
            <h3>INSIGHT CB</h3>
            <div className="img_container">
              <div className="img_box" ref={(el) => (boxRefs.current[0] = el)}></div>
              <img ref={(el) => (imgRefs.current[0] = el)} src="https://res.cloudinary.com/dvmuf6jfj/image/upload/v1726589541/Portfolio/Activities/square_jjgikh.png" alt="img" />
            </div>
          </div>
          <div className="act_horizon">
            {[ 
              'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1726581792/Portfolio/Activities/Screenshot_2024-09-17_192931_srq8sv.png',
              'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1726581792/Portfolio/Activities/Screenshot_2024-09-17_192746_ze8uyx.png',
              'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1726581791/Portfolio/Activities/Screenshot_2024-09-17_192847_ywptny.png',
              'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1726581793/Portfolio/Activities/Screenshot_2024-09-17_192716_s0bkkd.png'
            ].map((src, index) => (
              <div key={index} className="img_container">
                <div className="img_box" ref={(el) => (boxRefs.current[index + 1] = el)}></div>
                <img ref={(el) => (imgRefs.current[index + 1] = el)} src={src} alt="img" />
              </div>
            ))}
          </div>
        </span>
        <p ref={actCont1PRef}>
          I am proud to mention that my software has been adopted by Holy Cross Matriculation School to facilitate objective testing for 11th and 12th grade students, beginning in 2023 - present.
        </p>
      </div>
      <Line/>
      <div className="act_cont2">
        <div className="act_horizon">
          <span ref={(el) => (actCont2Refs.current[0] = el)}>
            <img src="https://res.cloudinary.com/dvmuf6jfj/image/upload/v1726576546/Portfolio/Activities/Screenshot_2024-09-17_175549-min_sg5lhk.png" alt="img" />
            <p>
            In February 2024, I was proud to be awarded the Software Excellence Award by the Assistant Commissioner of Salem. This accolade highlights my commitment to innovation and excellence in software development
            </p>
          </span>
          <span className='hacka' ref={(el) => (actCont2Refs.current[1] = el)}>
            <p className='hackap'>
            I had the privilege of participating in the Sheryians Reimagine Hackathon 2024 alongside my close collaborator, <a href="https://github.com/aayushsingh7">Ayush Singh</a>. Together, we successfully competed against numerous skilled teams from across India. I am proud to share that our duo advanced through the competition, making it to the second round out of four, standing strong against many professional squads.
            </p>
            <img src="https://res.cloudinary.com/dvmuf6jfj/image/upload/v1726645565/Portfolio/Activities/445794203_18271038583225804_6966730861374032100_n_s9pgyw.jpg" alt="img" />
          </span>
        </div>
      </div>
    </div>
  );
};

export default Activities;
