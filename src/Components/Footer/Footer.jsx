import React from 'react'
import './Footer.css'
import footer_logo from '../../assets/images/icons/my_logo.png'
import user_icon from '../../assets/user_icon.svg'

const Footer = () => {
  return (
    <div className='footer'>
        <div className="footer-top">
            <div className="footer-top-left">
                <img src={footer_logo} alt="" width={80} height={80}/>
                <p>I am a frontend developer form Philippines with 6 years of experience.</p>
            </div>
            <div className="footer-top-right">
                <div className="footer-email-input">
                    <img src={user_icon} alt="" />
                    <input type="email" placeholder='Enter your email'/>
                </div>
                <div className="footer-subscribe">Subscribe</div>
            </div>
        </div>
        <hr/>
        <div className="footer-bottom">
            <p className="footer-bottom-left">Copyright 2025 Athea Bayog. All rights reserve</p>
        </div>
    </div>
  )
}

export default Footer