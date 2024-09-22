import React, { useState, useEffect } from 'react';
import AwesomeSlider from 'react-awesome-slider';
import 'react-awesome-slider/dist/styles.css';
import projectData from './../json/renders.json';
import { FaLink } from "react-icons/fa";

const Renders = () => {


    const [projects, setProjects] = useState([]);

  useEffect(() => {
    setProjects(projectData);
  }, []);

  


  return (
    <div className="projects-container">
      <h2 className="projects-title">My Renders</h2>
      <AwesomeSlider className="awesome-slider-container-renders" style={{ backgroundColor: 'transparent' }}>
        {projects.map((project, index) => (
          <div key={index} className="project-card" style={{ backgroundColor: 'transparent' }}>
            <div className="project-content" style={{ backgroundColor: 'transparent' }}>
              <img src={project.img} alt={project.title} className="project-image" />
            </div>
          </div>
        ))}
      </AwesomeSlider>
    </div>
  )
}

export default Renders