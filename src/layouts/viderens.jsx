import React, { useState, useEffect } from 'react';
import AwesomeSlider from 'react-awesome-slider';
import 'react-awesome-slider/dist/styles.css';
import ReactPlayer from 'react-player';


const Videoren = () => {


    const [projects, setProjects] = useState([]);
    const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  useEffect(() => {
    fetch('/vidrens.json')
      .then(response => response.json())
      .then(data => setProjects(data))
      .catch(error => console.error('Error loading the projects data:', error));
  }, []);


  return (
    <div className="projects-container">
      <h2 className="projects-title">My Video Renders</h2>
      <AwesomeSlider className="awesome-slider-container">
        {projects.map((project, index) => (
           <div className="video-player-wrapper" style={{ backgroundColor: 'transparent' }}>
           {projects.length > 0 && (
             <ReactPlayer
               url={projects[currentVideoIndex]?.videoUrl}
               controls={false}
               width="100%"
               height="500px"
               loop={true}
               playing={true}
               
             />
           )}
         </div>
        ))}
      </AwesomeSlider>
    </div>
  )
}

export default Videoren