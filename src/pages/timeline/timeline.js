// Timeline.js
import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import './timeline.css';

const experiences = [
  {
    date: "May 2022 – November 2025",
    company: "Sytian Productions",
    role: "WordPress Developer",
    description:
      "Experienced in building and customizing dynamic WordPress websites using Elementor, ensuring pixel-perfect design, responsiveness, and optimized performance. Skilled in creating custom layouts, integrating plugins, and implementing user-friendly interfaces that align with client goals and brand identity. Dedicated to delivering clean, efficient code and seamless website functionality.",
  },
  {
    date: "2022 – March 2025",
    company: "Growth Rocket",
    role: "Frontend Developer",
    description:
      "Front-End & Custom Development: Specialized in Advanced Custom Fields (ACF) for tailored WordPress solutions, utilizing Bootstrap, custom JavaScript, and CSS to build responsive and visually engaging websites. Focused on clean, maintainable code and effective team collaboration to ensure scalable, high-quality project delivery.",
  },
  {
    date: "2021 – 2022",
    company: "iPhiTech IT and Digital Solutions",
    role: "IT Assistant",
    description:
      "Web Development: Designed and developed WordPress and Shopify websites using Elementor, Divi, and WP Bakery, focusing on responsive design, optimized performance, and enhanced online retail experiences.",
  },
];

const Timeline = () => {
  return (
    <section className=" py-5 timeline">
    <div className="container py-5 ">
        <h2 className="text-start fw-bold mb-3 text-light">Experience</h2>
        <p className="text-start  text-white mb-5">
          Creative WordPress Developer with hands-on experience in building responsive and high-performing websites using Elementor. Skilled in customizing layouts, optimizing performance, and delivering modern, user-focused web solutions.
        </p>
      <div className="position-relative" style={{ marginTop: '5rem' }}>
        {/* Vertical line */}
        <div
          className="position-absolute top-0 start-0"
          style={{ width: "2px", height: "100%", backgroundColor: "#fff", left: "20px" , zIndex: "0" }}
        ></div>

        <div className="d-flex flex-column gap-5 ms-5">
          {experiences.map((exp, index) => (
            <div key={index} className="position-relative">
              {/* Circle */}
              <div
                className="position-absolute rounded-circle"
                style={{
                  width: "8px",
                  height: "8px",
                  backgroundColor: "#fff",
                  left: "-51px",
                  top: "5px",
                }}
              ></div>

              <div  style={{ textAlign:"start"}}>
                <span className="badge  mb-2">{exp.date}</span>
                <h4 className="text-white" style={{ marginTop: '2rem' }}>{exp.company}</h4>
                <p className=" text-white">@ {exp.role}</p>
                <p >{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </section>
  );
};

export default Timeline;
