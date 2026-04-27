import React, { forwardRef } from 'react'
import Card from '../Card/Card'
import './Projects.css'
import gemini from '../../assets/Gemini.png'
import zypit from '../../assets/zypit.png'
import portfolio from '../../assets/portfolio.png'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)

function Projects() {
  useGSAP(() => {
    gsap.from("#para", {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: "#para",
        scroll: "body",
        scrub: 2,
         
        start: "top 80%",
        end: "top 30%",
      }
    });
    gsap.from(".slider", {
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".slider",
        scroll: "body",
        scrub: 2,
         
        start: "top 80%",
        end: "top 30%",
      }
    });
  });

  return (
     <div id="projects">
        <h1 id='para'> 0 - 1 YEAR EXPERIENCE IN PROJECTS </h1>
        <div className="slider">
          <Card  title ="Zypit - A Grocery App" image={zypit}/>
          <Card  title ="AI ChatApp" image={gemini}/>
          <Card  title ="Personal Portfolio" image={portfolio}/>
        </div>
       

     </div>
  )
}

export default Projects
