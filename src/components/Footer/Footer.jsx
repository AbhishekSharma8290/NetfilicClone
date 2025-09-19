import React from 'react'
import './Footer.css'
import youtube_icon from '../../assets/youtube_icon.png'
import twitter_icon from '../../assets/twitter_icon.png'
import instagram_icon from '../../assets/instagram_icon.png'
import facebook_icon from '../../assets/facebook_icon.png'



const Footer = () => {
  return (
    <div className='footer'>
<div className="footer-icons">
  <img src={youtube_icon} alt="" />
  <img src={twitter_icon} alt="" />
  <img src={instagram_icon} alt="" />
  <img src={facebook_icon} alt="" />
</div>
<ul>
  <li>audio description</li>
  <li>Help center</li>
  <li>gift card</li>
  <li>media center</li>
  <li>jobs</li>
  <li>tearms of use</li>
  <li>privacy</li>
  <li>legal notice</li>
  <li>cookies</li>
  <li>coprate Information</li>
  <li>contect us</li>
</ul>
<p><div className="copyright-text">© 2025 Abhishek Sharma. All Rights Reserved.
</div></p>
    </div>
  )
}

export default Footer