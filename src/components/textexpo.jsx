import React from 'react';
import TextReveal from "@/components/magicui/text-reveal";
import { Vortex } from "./ui/vortex";

const Textexpo = () => {
  return (
    
    <div className='textexpo_con'  > 
    <div className="vortex">
    <Vortex
        backgroundColor="transparent"
        rangeY={500}
        particleCount={500}
        baseHue={240}
        className="vortex"
      >
        </Vortex>
    </div>
    <span>
       
    <TextReveal 
        text="I am a Passionate Web Developer, 3D Modeler, 3D Animator from Salem, Tamil Nadu, India. I take responsibility for crafting good user-friendly web applications and software."
        className="textre"
      />
    </span>
      
    </div>
  );
};

export default Textexpo;
