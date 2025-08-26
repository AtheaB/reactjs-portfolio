import React from 'react'
import './Hero.css'
import profile_img from '../../assets/profile_img.png'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Hero = () => {
  return (
    <div id='home' className='hero'>
        <img width={360} height={360} src={profile_img} alt="" />
        <h1><span>I'm Athea Bayog,</span> frontend developer based in Philippines.</h1>
        <p>Front-End Developer with 6+ years of experience building scalable, responsive, and user-friendly web applications.</p>
        <div className='hero-action'>
            <div className='hero-connect'>
              <AnchorLink className='anchor-link' offset={50} href='#contact'>Connect with me</AnchorLink>
              </div>
            <div className="hero-resume"><a  href="/cv/Athea_Bayog_CV.pdf" target="_blank" rel="noopener noreferrer">My Resume</a></div>
        </div>
    </div>
  )
}

export default Hero