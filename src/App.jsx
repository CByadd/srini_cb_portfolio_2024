import { useState } from 'react'
import './App.css'
import Navbar from './components/navbar'
import Hero from './components/hero'
import Contact from './components/contact'
import Content from './components/content'
import UD from './UD.jsx';
function App() {
  const [count, setCount] = useState(0)

  

  return (
    <>
      <div>
        {/* <h1>Srinivash</h1>
        <Navbar/>
        <Hero/>
        <Content/>
        <Contact/> */}
        
      </div>
      <UD/>
    </>
  )
}

export default App
