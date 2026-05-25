import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import portfolioimg from '../../assets/portfolioimg.png'

const About = () => {
  return (
    <div id='about' className='about'>
        <div className="about-title">
            <h1>About Me</h1>
            <img src={theme_pattern} alt="" />
        </div>
        <div className="about-sections">
            <div className="about-left">
                <img src={portfolioimg} alt="" />
            </div>
            <div className="about-right">
                <div className="about-para">
                     <p>
    I'm Prabhat Kumar, a Backend-Focused Java Full Stack Developer
    with 5+ years of experience in designing and developing scalable
    enterprise applications using Java, Spring Boot, Microservices,
    React.js, Kafka, Docker, and AWS.
  </p>
   <p>
    I specialize in building secure REST APIs, distributed systems,
    cloud-native applications, and modern responsive user interfaces.
    Experienced in Banking, E-Commerce, and ERP domains with strong
    expertise in System Design, Performance Optimization, and Clean Architecture.
  </p>

                    <p>
    Passionate about learning new technologies, solving complex backend
    challenges, and delivering high-performance applications with
    scalable microservices architecture.
  </p>
                </div>
                <div className="about-skills">
                    <div className="about-skill"><p>SPRING BOOT</p><hr style={{width:"90%"}}/></div>
                    <div className="about-skill"><p>MICROSERVICES</p><hr style={{width:"60%"}}/></div>
                    <div className="about-skill"><p>CORE JAVA</p><hr style={{width:"91%"}}/></div>
                    <div className="about-skill"><p>HIBERNATE</p><hr style={{width:"70%"}}/></div>
                    <div className="about-skill"><p>MySQL</p><hr style={{width:"70%"}}/></div>
                    <div className="about-skill"><p>REACT JS</p><hr style={{width:"75%"}}/></div>
                    <div className="about-skill"><p>JAVASCRIPT</p><hr style={{width:"50%"}}/></div>
                </div>
            </div>
        </div>
        <div className="about-achievements">

  <div className="about-achievement">
      <h1>5+</h1>
      <p>YEARS OF EXPERIENCE</p>
  </div>
<hr/>
  <div className="about-achievement">
      <h1>35+</h1>
      <p>REST APIs DEVELOPED</p>
  </div>
<hr/>
  <div className="about-achievement">
      <h1>6+</h1>
      <p>MICROSERVICES BUILT</p>
  </div>

</div>
    </div>
  )
}

export default About