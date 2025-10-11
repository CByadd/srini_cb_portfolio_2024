import { useEffect, useState } from 'react';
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
import Loader from './components/loader'; // Import the Loader
import Strange from './pages/Strange';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize Lenis with smooth scrolling
    const lenis = new Lenis({
      smooth: true,
      lerp: 0.1,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Simulate loading of all components
    const timeout = setTimeout(() => {
      setLoading(false); // Set loading to false after loading is complete
    }, 1000); // Adjust time based on your loading needs

    return () => {
      lenis.destroy();
      clearTimeout(timeout); // Clean up timeout
    };
  }, []);

  if (loading) {
    return <Loader />; // Show loader while loading
  }

  return (
    <>
      <div>
        
        {/* Navbar and sections */}
        {/* <Navbar /> */}
        {/* <ScrollAnimationComponent/> */}
        {/* <Hero />
        <Textexpo />
        <Line />
        <Content />
        <Contact /> */}
        {/* <Footer/> */}
        <Strange/>
      </div>
    </>
  );
}

export default App;
