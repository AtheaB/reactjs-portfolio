import React from 'react'
import Slider from "react-slick";   // slider library
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'

// Replace with your actual images
import img1 from '../../assets/images/nature_explorer.jpg'
import img2 from '../../assets/images/i_play.jpg'
import img3 from '../../assets/images/coding_life.jpg'

const About = () => {
  // Slider settings
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    swipe: true,  // allow mobile swipe
  };

  return (
    <div id='about' className='about'>
      <div className="title-box">
        <h1>About me</h1>
        <img src={theme_pattern} alt="" />
      </div>

      <div className="about-sections">
        {/* LEFT SIDE - IMAGE SLIDER */}
        <div className="about-left">
          <Slider {...settings}>
            <div>
              <img src={img1} alt="Nature Explorer" width={300} height={380}/>
              <p className="about-caption">Nature Explorer</p>
            </div>
            <div>
              <img src={img2} alt="Nature Explorer 2" width={300} height={380}/>
              <p className="about-caption">Coding Life</p>
            </div>
            <div>
              <img src={img3} alt="Nature Explorer 3" width={300} height={380}/>
              <p className="about-caption">I Play</p>
            </div>
          </Slider>
        </div>

        {/* RIGHT SIDE - TEXT */}
        <div className="about-right">
          <div className="about-para">
            <p>
              A Frontend Developer who loves crafting beautiful, responsive websites 
              that bring ideas to life. I specialize in translating wireframes into 
              functional products, optimizing user experiences, and working with 
              technologies like React, JavaScript, and CSS.
            </p>
            <p>
              Currently, I’m open to opportunities where I can contribute to exciting 
              projects and grow as a developer.
            </p>
          </div>

          <div className="about-skills">
            <div className="about-skill">
              <p>HTML & CSS</p> <hr style={{width: '100%'}}/>
            </div>
            <div className="about-skill">
              <p>React JS</p> <hr style={{width: '60%'}}/>
            </div>
            <div className="about-skill">
              <p>Javascript</p> <hr style={{width: '70%'}}/>
            </div>
            <div className="about-skill">
              <p>VueJS</p> <hr style={{width: '50%'}}/>
            </div>
          </div>
        </div>
      </div>

      {/* ACHIEVEMENTS */}
      <div className="about-achievements">
        <div className="about-achievement">
          <h1>6+</h1>
          <p>YEARS OF EXPERIENCE</p>
        </div>
        <hr/>
        <div className="about-achievement">
          <h1>50+</h1>
          <p>PROJECTS COMPLETED</p>
        </div>
        <hr/>
        <div className="about-achievement">
          <h1>10+</h1>
          <p>HAPPY CLIENTS</p>
        </div>
      </div>
    </div>
  )
}

export default About
