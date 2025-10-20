import { useEffect, useState } from 'react';
import './header.css';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import logoImg from "../assets/kent-logo.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faInstagram, faTwitter } from "@fortawesome/free-brands-svg-icons";

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 991);
    };

    const handleScroll = () => {
      if (!isMobile) {
        setScrolled(window.scrollY > 50);
      }
    };

    handleResize(); // initial check
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isMobile]);

  return (
    <Navbar
      expand="lg"
      variant="light"
      className={`header py-3 fixed-top ${
        scrolled || isMobile ? 'scrolled' : ''
      }`}
    >
      <Container>
        {/* Logo / Brand */}
        <Navbar.Brand href="#home" className="fw-bold fs-4">
           <img
                src={logoImg}
                alt="Skills Illustration"
                className=" img-fluid rounded-3 shadow"
                id="logo"
            />
      
        </Navbar.Brand>

        {/* Hamburger for mobile */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          {/* Left-aligned main nav links */}
          <Nav className="me-auto text-center">
            <Nav.Link as={NavLink} to="/">Home</Nav.Link>
            <Nav.Link as={NavLink} to="/about">About</Nav.Link>
            <Nav.Link as={NavLink} to="/project">Projects</Nav.Link>
            <Nav.Link as={NavLink} to="/contact">Contact</Nav.Link>
          </Nav>

          {/* Right-aligned social links */}
            <div className="flex gap-4 text-2xl social-icon">
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                <FontAwesomeIcon icon={faFacebook} className="text-blue-600 hover:text-blue-800 social-icon"  />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <FontAwesomeIcon icon={faInstagram} className="text-pink-500 hover:text-pink-700 social-icon" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer">
                <FontAwesomeIcon icon={faTwitter} className="text-sky-500 hover:text-sky-700 social-icon" />
              </a>
            </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
