import React from 'react'
import './Navbar.css' // Assuming you have some styles for Navbar
import {useState , useEffect} from 'react'
import reactLogo from '../assets/react.svg'
import { MdLightMode } from "react-icons/md";
import { MdDarkMode } from "react-icons/md";

function Navbar() {
    const [darkMode, setDarkMode] = useState(false);

    const handleToggle = () =>
    {
        setDarkMode(!darkMode);
    }

    useEffect(() =>
    {
        if(darkMode)
        {
            document.body.classList.add("dark-mode");
        }
        else
        {
            document.body.classList.remove("dark-mode");
        }


     } ,[darkMode]);

  return (
    <>
    <header className="navbar-container">
        <h1 className="heading"><img src={reactLogo} alt="React Logo"  className="logo-react"/><span>ReactJS</span></h1>
        <button className="toggle-btn" onClick={handleToggle}>{darkMode ? <MdLightMode /> : <MdDarkMode />}</button>
 </header>
    </>
  )
}

export default Navbar