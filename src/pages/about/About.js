import React from 'react';
import './about.css';
import skillsImg from "../../assets/kent-profile.jpg";

function About() {
   return (
    <section className="about-section">
      <div className="container">
        <h1 className="text-start fw-bold mb-3 text-light">My Skills</h1>
        <p className="text-start  text-white mb-5">
         Experienced in WordPress development using Elementor, ACF, and custom themes to build responsive websites.
        </p>

        

       <div className="row justify-content-start gap-4 about-to-me">
          {/* Left Image */}
          <div className="col-lg-4 text-start mb-4 mb-md-0  ">
            <img
              src={skillsImg}
              alt="Skills Illustration"
              className="img-fluid rounded-3 shadow"
            />
          </div>

          {/* Right Skills */}
          <div className="col-lg-7">
            <div className="row g-3">
              <h2 className=" text-start text-white ">  Web Developer WordPress & Shopify  Custom Themes & Government Websites</h2>
              <p className=" text-start ">  I’m a passionate web developer with over a year of experience in IT support and website development. I started as an IT Assistant, where I built my skills in WordPress using page builders like Elementor, Divi, and WPBakery. My drive and curiosity led me to transition into a Junior Developer role, working on custom WordPress themes and tailoring websites to meet client needs.</p>
              <p className=" text-start ">  I also have experience working on government websites, ensuring they meet accessibility, performance, and security standards. Additionally, I have 6 months of experience building Shopify stores, creating functional and visually appealing e-commerce websites. I take pride in writing clean, efficient code while delivering user-friendly and engaging web experiences.</p>
            </div>
          </div>
        </div>
      </div>


    </section>
    );
}

export default About;
