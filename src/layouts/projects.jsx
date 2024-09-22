import React, { useState, useEffect, useRef } from 'react';
import AwesomeSlider from 'react-awesome-slider';
import 'react-awesome-slider/dist/styles.css';
import { FaLink } from "react-icons/fa";
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const containerRef = useRef(null);

  useEffect(() => {
    fetch('/project.json')
      .then(response => response.json())
      .then(data => setProjects(data))
      .catch(error => console.error('Error loading the projects data:', error));

    // GSAP Animations
    gsap.fromTo('.projects-title', 
      { opacity: 0, y: -50 }, 
      { opacity: 1, y: 0, duration: 1, scrollTrigger: {
          trigger: '.projects-title',
          start: 'top 80%',
          end: 'top 60%',
          scrub: true
        }
      });

    gsap.fromTo('.awesome-slider-container', 
      { opacity: 0, y: 150 }, 
      { opacity: 1, y: 0, duration: 1.5, scrollTrigger: {
          trigger: '.projects-title',
          start: 'top 80%',
          end: 'top 60%',
          scrub: true
        }
      });
  }, []);

  return (
    <div className="projects-container" ref={containerRef}>
      <h2 className="projects-title">My Projects</h2>
      <AwesomeSlider className="awesome-slider-container">
        {projects.map((project, index) => (
          <div key={index} className="project-card" style={{ backgroundColor: 'transparent' }}>
            <div className="project-content">
              <img src={project.img} alt={project.title} className="project-image" />
              <span>
                <div className="detailsholder">
                  <h3>{project.title}</h3>
                  <p>{project.details}</p>
                </div>
                <div className='buttonholder'>
                  <button><FaLink /></button>
                </div>
              </span>
            </div>
          </div>
        ))}
      </AwesomeSlider>
    </div>
  );
};

export default Projects;
