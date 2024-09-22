import React from "react";
import Projects from "./../layouts/projects.jsx";
import About from "./../layouts/about.jsx";
import Skills from "./skills.jsx";
import Renders from "../layouts/renders.jsx";
import Videoren from "../layouts/viderens.jsx";
import Activities from "../layouts/activities.jsx";
import Line from "./line.jsx";

const Content = () => {
  return (
    <div>
      <Skills/>
      <Line/>
      <Projects />
      <Renders/>
      <Videoren/>
      <Line/>
      <Activities/>
    </div>
  );
};

export default Content;
