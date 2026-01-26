import React, { useEffect, useState } from 'react';
import './hero.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import bgImage from '../assets/newbg.jpg';
import Resume from '../assets/resumae.pdf';
import skillsImg from "../assets/kent-profile.jpg";

function Hero() {
  const [text, setText] = useState('');
  const fullText = "Buuilding products, crafting code, exploring the web."; // Full text
  const typingSpeed = 150; // Speed of typing (ms per character)
  
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setText((prev) => prev + fullText.charAt(i));
        i++;
      } else {
        // Make sure the full text is set before clearing the interval
        clearInterval(timer);
      }
    }, typingSpeed);

    return () => clearInterval(timer); // Cleanup interval on component unmount
  }, []);

  return (
    <section className="hero" style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <div className="overlay position-absolute top-0 start-0 w-100 h-100"></div>
      <div className="container z-index-4 position-relative hero-content">
        <div className="row">
          {/* Column 1 */}
          <div className="col-md-4">
            <div className="p-3 text-white text-start">
              <img
                           src={skillsImg}
                           alt="Skills Illustration"
                           className="img-fluid rounded-3 shadow"
                         />
            </div>
          </div>

          {/* Column 2 */}
          <div className="col-md-8">
            <div className="p-3 text-white text-start">
              <h1>{text}</h1>
              <p>I’m Kent, a WordPress Developer with 4+ years of experience building custom, responsive, and optimized WordPress websites.</p>
            <a href="/about" className="btn btn-primary me-3 custom-button-1" role="button">More About Us</a>
            <a 
                href={Resume} 
                className="btn btn-light custom-button-2" 
                role="button" 
                target="_blank" 
                rel="noreferrer"
              >
                Download CV
              </a>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
