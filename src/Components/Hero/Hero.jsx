import React from 'react'
import './Hero.css'
import portfolioimag from '../../assets/portfolioimg.png'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Hero = () => {
  return (
    <div id='home' className='hero'>
        <img src={portfolioimag} alt=''/>
      <h1>
  <span>Building Scalable</span><br/>
  Java Full Stack Applications
</h1>

<p>
  I'm Prabhat Kumar, a Java Full Stack Developer passionate about
  developing secure, scalable, and high-performance enterprise solutions
  using Spring Boot, Microservices, React.js, Kafka, Docker, and AWS.
  Experienced in Banking, E-Commerce, and ERP domains with strong
  expertise in backend architecture and modern UI development.
</p>
        <div className="hero-action">
            <div className="hero-connect"><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect With Me</AnchorLink></div>
            <div className="hero-resume">My resume</div>
        </div>
    </div>
  )
}

export default Hero