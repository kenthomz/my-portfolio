import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./skills.css";
import skillsImg from "../assets/icon-port.png"; // replace with your own image

function Skills() {
  const skills = [
    { name: "Web Design", percent: 80 },
    { name: "UI/UX Design", percent: 80 },
    { name: "Web Development", percent: 86 },
    { name: "WordPress", percent: 90 },
    { name: "Shopify", percent: 60 },
    { name: "React / Angular", percent: 60 },
  ];

  return (
    <section className="skills-section">
      <div className="container">
        <h2 className="text-center fw-bold mb-3 text-light">My Skills</h2>
        <p className="text-center  text-white mb-5">
          I build clean, modern, and responsive web applications with love and
          logic.
        </p>

        <div className="row align-items-center gap-4">
          {/* Left Image */}
          <div className="col-md-5  mb-4 mb-md-0">
            <img
              src={skillsImg}
              alt="Skills Illustration"
              className="img-fluid rounded-3 shadow"
            />
          </div>

          {/* Right Skills */}
          <div className="col-md-6">
            <div className="row g-3">
              {skills.map((skill, index) => (
                <div className="col-md-6" key={index}>
                  <div className="skill-box d-flex justify-content-between  px-3 py-2">
                    <div className="d-flex align-items-center  justify-content-between">
                      <i className="bi bi-check2-square me-2 text-warning"></i>
                      {skill.name}
                    </div>
                    <span className="badge bg-warning text-dark">
                      {skill.percent}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
