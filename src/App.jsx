import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import './App.css';
import Navbar from './components/navbar';
import Hero from './components/hero';
import Contact from './components/contact';
import Content from './components/content';
import Textexpo from './components/textexpo';
import Footer from './layouts/footer';
import ScrollAnimationComponent from './layouts/hello';
import Line from './components/line';

function App() {
  useEffect(() => {
    // Initialize Lenis with smooth scrolling
    const lenis = new Lenis({
      smooth: true,
      lerp: 0.1,  // Smoother scroll (you can adjust this for the desired speed)
      infinite: false, // Set true for infinite scrolling
    });

    // Animation loop to keep the scroll effect updated
    function raf(time) {
      lenis.raf(time); // Updates the scroll position
      requestAnimationFrame(raf); // Loop for continuous smooth scrolling
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();  // Clean up Lenis when the component is unmounted
    };
  }, []);

  return (
    <>
      <div>
        {/* Navbar and sections */}
        {/* <Navbar /> */}
        {/* <ScrollAnimationComponent/> */}
        <Hero />
        <Textexpo />
        <Line/>
        <Content />
        <Contact />
        {/* <Footer/> */}
      </div>
    </>
  );
}

export default App;
