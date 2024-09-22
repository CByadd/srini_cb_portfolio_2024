import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Line from './line';

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [currentlyLearning, setCurrentlyLearning] = useState([]);
  const skillRefs = useRef([]);
  const learningRefs = useRef([]);
  const eduRefs = useRef([]);
  const headerRefs = useRef([]);

  useEffect(() => {
    // Fetch both skills and currently learning data in parallel
    Promise.all([
      fetch('/skills.json').then(response => response.json()),
      fetch('/currentlylearning.json').then(response => response.json())
    ])
    .then(([skillsData, learningData]) => {
      setSkills(skillsData);
      setCurrentlyLearning(learningData);
    })
    .catch(error => console.error('Error loading data:', error));
  }, []);

  useEffect(() => {
    // Animate headers (h1, h2)
    headerRefs.current.forEach(header => {
      if (header) {
        gsap.fromTo(header, { opacity: 0, y: 50 }, {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: header,
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        });
      }
    });

    // Apply GSAP animations to the skills section with a wave effect
    gsap.fromTo(skillRefs.current, 
      { opacity: 0, y: 50 }, 
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,  // Creates the wave effect by staggering each element
        scrollTrigger: {
          trigger: '.skill-icon-maincontainer',
          start: 'top 50%',
          toggleActions: 'play none none none',
        }
      }
    );

    // Apply GSAP animations to the currently learning section with a wave effect
    gsap.fromTo(learningRefs.current, 
      { opacity: 0, y: 50 }, 
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,  // Wave effect for currently learning section
        scrollTrigger: {
          trigger: '.skill-icon-maincontainer.current',
          start: 'top 50%',
          toggleActions: 'play none none none',
          markers:true
        }
      }
    );

    // Apply GSAP animations to the education section
    eduRefs.current.forEach((edu) => {
      if (edu) {
        gsap.fromTo(edu, { opacity: 0, y: 50 }, {
          opacity: 1,
          y: 0,
          duration: 1,
             ease:"power2.inOut",
          scrollTrigger: {
            trigger: edu,
            start: 'top 50%',
         
            toggleActions: 'play',
          }
        });
      }
    });
  }, [skills, currentlyLearning]);

  return (
    <div className='skill-icon-wrapper'>
      <h1 ref={el => headerRefs.current[0] = el}>My Skills</h1>
      <div className="skill-icon-maincontainer">
        {skills.map((skill, index) => (
          <div
            key={skill.id}
            className="skill-icon"
            ref={el => skillRefs.current[index] = el}
          >
            <img src={skill.icon} alt={skill.name} />
          </div>
        ))}
      </div>

      <h2 ref={el => headerRefs.current[1] = el}>Currently Learning</h2>
      <div className="skill-icon-maincontainer current">
        {currentlyLearning.map((learning, index) => (
          <div
            key={learning.id}
            className="skill-icon"
            ref={el => learningRefs.current[index] = el}
          >
            <img src={learning.icon} alt={learning.name} />
          </div>
        ))}

      </div>

      <Line/>

      <div className="educon">
        <span ref={el => eduRefs.current[0] = el}>
          <h2 ref={el => headerRefs.current[2] = el}>Education</h2>
          <p>Currently Studying <i>B.E CSE 1st Year</i> at </p>
          <a href='https://dgct.ac.in/'>
            <img src="https://res.cloudinary.com/dvmuf6jfj/image/upload/v1726546832/Portfolio/dgct-logo-3_dcstib.png" alt="img" />
            Dhirajlal Gandhi College of Technology
          </a>
        </span>
        <span ref={el => eduRefs.current[1] = el}>
          <p>Completed my Higher Secondary Education in 2024 at</p>
          <a href="https://www.salemholycross.com/">
            <img src="https://res.cloudinary.com/dvmuf6jfj/image/upload/v1726548508/Portfolio/57669a_d151a417b94346229a50faacc5a368c3_mv2-removebg-preview_cyff0h.png" alt="img" />
            HOLY CROSS MATRICULATION HIGHER SECONDARY SCHOOL
          </a>
        </span>
      </div>
    </div>
  );
};

export default Skills;
