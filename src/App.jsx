import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import SkillsCard from './components/SkillsCard';

function App() {


  return (
    <>
     
      <Navbar />
       <div style={{ padding: "20px" }}>
        <SkillsCard />
      </div>
    </>
  )
}

export default App
