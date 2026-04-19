import React from 'react'
import './About.css'
import Card from '../Card/Card'
import mern from '../../assets/mern.png'
import java from '../../assets/java.png'
import cpp from '../../assets/cpp.png'
import python from '../../assets/python.png'
import dsa from '../../assets/dsa.png'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import{ ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)
function About() {
  useGSAP (()=>{
    gsap.from(".circle",{
      x : -100,
      duration : 1,
      opacity : 0,
      stagger : 1,
      scrollTrigger : {
        trigger : ".circle",
        scroll : "body",
        scrub : 2,
         
        start : "top 60%",
        end : "top 30%",
      }

    })
      gsap.from(".line",{ 
        x : -100,
        duration : 1,
        opacity : 0,  
        stagger : 1,
        scrollTrigger : {
          trigger : ".line",
          scroll : "body",
          scrub : 2,
          
          start : "top 60%",
          end : "top 30%",
        }
      })  
       gsap.from(".aboutdetails h1",{ 
        x : -100,
        duration : 1,
        opacity : 0,  
        stagger : 1,
        scrollTrigger : {
          trigger : ".aboutdetails h1",
          scroll : "body",
          scrub : 2,
          
          start : "top 60%",
          end : "top 30%",
        }
      })  
       gsap.from(".aboutdetails ul",{ 
        y : 100,
        duration : 1,
        opacity : 0,  
        stagger : 1,
        scrollTrigger : {
          trigger : ".aboutdetails ul",
          scroll : "body",
          scrub : 2,
          
          start : "top 60%",
          end : "top 30%",
        }
      })  
        gsap.from(".rightabout",{
        x : 100,
        duration : 1,
        opacity : 0,
        stagger : 1,
        scrollTrigger : {
          trigger : ".rightabout",    
          scroll : "body",
          scrub : 2,
           
          start : "top 60%",
          end : "top 30%",
        }
      })  

    




  })
  return (
    <div id="about">
      <div className="leftabout">
        <div className="circle-line">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
        </div>
        <div className="aboutdetails">
          <div className="personalinfo">
            <h1> Personal Information</h1>
            <ul>
              <li>
                <span>NAME </span> : Asad Varsi
              </li>
              <li>
                <span>GENDER</span> : MALE
              </li>
              <li>
                <span>LANGUAGE </span> : ENGLISH, HINDI
              </li>
            </ul>
          </div>
           <div className="education">
            <h1> Education</h1>
            <ul>
              <li>
                <span>INSTITUTE </span> :  ABES ENGINEERING COLLEGE
              </li>
              <li>
                <span>DEGREE</span> : BTECH
              </li>
              <li>
                <span>BRANCH </span> :  Computer Science and Engineering
              </li>
              <li>
                <span>CGPA </span> : 8.21
              </li>
            </ul>
          </div>
          <div className="skills">
            <h1> Skills</h1>
            <ul>
              <li>
                 DSA
              </li>
              <li>
                 C++, &nbsp;PYTHON ,&nbsp; SQL
              </li>
              <li>
                 MERN STACK WEB DEVELOPMENT
              </li>
            </ul>
          </div>
          <div className="courseWork">
            <h1> Course Work</h1>
            <ul>
              <li>
                 Object Oriented Programming
              </li>
              <li>
                 Database Management System
              </li>
              <li>
                 Computer Network
              </li>
              <li>
                 Operating System
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="rightabout">
        <Card title="MERN STACK WEB DEVELOPER" image={mern}/>
          <Card title="DSA" image={dsa} />
         <Card title="C++" image={cpp} />
         <Card title="PYTHON" image={python} />
         <Card title="JAVA" image={java} />
      </div>
    </div>
  )
}

export default About
