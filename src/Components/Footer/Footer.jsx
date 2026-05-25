import React from 'react'
import './Footer.css'
import footer_logo from '../../assets/footer_logo.svg'
import user_icon from '../../assets/user_icon.svg'

const Footer = () => {
  return (
    <div className='footer'>
        <div className="footer-top">
            <div className="footer-top-left">
                {/* <img src={footer_logo} alt="" /> */}
                <p>
  I’m a Java Full Stack Developer with 5+ years of experience
  in building scalable and secure enterprise applications using
  Java, Spring Boot, Hibernate, Microservices, React.js,
  REST APIs, Kafka, Docker, and AWS.

  I specialize in backend development, distributed systems,
  system design, and modern responsive frontend applications.
  Passionate about solving complex problems and developing
  high-performance applications for Banking, E-Commerce,
  and ERP domains.
</p>
            </div>
            <div className="footer-top-right">
                <div className="footer-email-input">
                    <img src={user_icon} alt="" />
                    <input type="email" placeholder='Enter Your Email' />
                </div>
                <div className="footer-subscribe">Subscribe</div>
            </div>
        </div>
        <hr />
        <div className="footer-bottom">
            <p className='footer-bottom-left'>© 2026 GPTJAVA. All rights reserved.</p>
            <div className="footer-bottom-right">
                <p>Terms of Services</p>
                <p>Privacy Policy</p>
                <p>Connect With Me</p>
            </div>
        </div>
    </div>
  )
}

export default Footer