import React, { useState, useEffect, useRef } from 'react';
import AwesomeSlider from 'react-awesome-slider';
import 'react-awesome-slider/dist/styles.css';
import ReactPlayer from 'react-player';
import projectData from './../json/vidrens.json';

const Videoren = () => {
  const [projects, setProjects] = useState([]);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [allVideosLoaded, setAllVideosLoaded] = useState(false);
  const [loadedVideos, setLoadedVideos] = useState(0);
  const videoRefs = useRef([]);

  useEffect(() => {
    setProjects(projectData);
  }, []);

  useEffect(() => {
    if (loadedVideos === projects.length) {
      setAllVideosLoaded(true);
    }
  }, [loadedVideos, projects]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const videoIndex = Number(entry.target.getAttribute('data-index'));
          if (entry.isIntersecting) {
            // Play the video and unmute when in viewport
            setCurrentVideoIndex(videoIndex);
            videoRefs.current[videoIndex].unMute();
          } else {
            // Mute the video when out of the viewport
            videoRefs.current[videoIndex].mute();
          }
        });
      },
      { threshold: 0.5 }
    );

    if (videoRefs.current.length) {
      videoRefs.current.forEach((video) => {
        observer.observe(video.wrapper);
      });
    }

    return () => observer.disconnect();
  }, [projects]);

  const handleVideoLoad = () => {
    setLoadedVideos((prev) => prev + 1);
  };

  return (
    <div className="projects-container">
      <h2 className="projects-title">My Video Renders</h2>

      {!allVideosLoaded ? (
        <div className="loading-skeleton">Loading videos...</div>
      ) : (
        <AwesomeSlider className="awesome-slider-container">
          {projects.map((project, index) => (
            <div
              className="video-player-wrapper"
              style={{ backgroundColor: 'transparent' }}
              key={index}
              data-index={index}
            >
              <ReactPlayer
                ref={(el) => (videoRefs.current[index] = el)}
                url={project.videoUrl}
                controls={true}
                width="100%"
                height="500px"
                loop={false}
                playing={currentVideoIndex === index}
                onReady={handleVideoLoad}
                light={true}
              />
            </div>
          ))}
        </AwesomeSlider>
      )}
    </div>
  );
};

export default Videoren;
