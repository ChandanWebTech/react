import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Instagram, Facebook, Tiktok, Twitter } from "react-bootstrap-icons";
import { Link } from "react-router-dom";

const Footer = () => {
  const footerStyle = {
    backgroundColor: "#033040",
    color: "rgba(233, 240, 243, 0.8)",
    padding: "100px 0 40px 0",
    fontFamily: '"Geist", sans-serif',
    overflow: "hidden",
  };

  const navLinkStyle = {
    color: "rgba(233, 240, 243, 0.8)",
    textDecoration: "none",
    fontSize: "1.1rem",
    fontWeight: "400",
    transition: "0.3s ease",
  };

  const socialCircle = {
    width: "38px",
    height: "38px",
    backgroundColor: "#a9ffca",
    borderRadius: "50%",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#033040",
    marginLeft: "12px",
    textDecoration: "none",
    transition: "transform 0.3s ease",
  };

  const bigLogoStyle = {
    fontSize: "clamp(5rem, 20vw, 18rem)",
    fontWeight: "600",
    letterSpacing: "-0.06em",
    background:
      "linear-gradient(to top, rgba(246, 246, 246, 0.8) 0%, rgba(3, 48, 64, 0) 85%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    display: "block",
    lineHeight: "0.8",
    marginTop: "60px",
    marginBottom: "20px",
    textAlign: "center",
    userSelect: "none",
    pointerEvents: "none",
  };

  return (
    <footer style={footerStyle}>
      <Container fluid className="px-lg-5 fadeInUp-animation ">
        <Row className="align-items-start">
          <Col lg={5} className="mb-5 mb-lg-0">
            <p
              style={{
                maxWidth: "420px",
                fontSize: "1.15rem",
                lineHeight: "1.5",
              }}
            >
              We’re dedicated to making your outdoors look its best. From
              regular lawn mowing to complete garden care, our experienced team
              delivers reliable service with a personal touch.
            </p>
          </Col>

          <Col lg={7}>
            <div className="d-flex flex-column align-items-lg-end">
              <div className="d-flex flex-wrap gap-4 mb-4 justify-content-start justify-content-lg-end w-100">
                <Link to="/" style={navLinkStyle}>
                  Home
                </Link>
                <Link to="/about" style={navLinkStyle}>
                  About Us
                </Link>
                <Link to="/service" style={navLinkStyle}>
                  Services
                </Link>
                <Link to="/blog" style={navLinkStyle}>
                  Blog
                </Link>
                <Link to="/Pages" style={navLinkStyle}>
                  Pages
                </Link>
                <Link to="/contact" style={navLinkStyle}>
                  Contact Us
                </Link>
              </div>

              <div className="d-flex justify-content-lg-end">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  style={socialCircle}
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  style={socialCircle}
                >
                  <Facebook size={18} />
                </a>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noreferrer"
                  style={socialCircle}
                >
                  <Tiktok size={18} />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noreferrer"
                  style={socialCircle}
                >
                  <Twitter size={18} />
                </a>
              </div>
            </div>
          </Col>
        </Row>

        <div className="reveal-on-scroll" style={bigLogoStyle}>
          GreenSpire
        </div>

        <Row
          className="pt-4 align-items-center"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <Col xs={6}>
            <Link to="/privacy" style={{ ...navLinkStyle, fontSize: "0.9rem" }}>
              Privacy Policy
            </Link>
          </Col>
          <Col xs={6} className="text-end">
            <p className="mb-0" style={{ fontSize: "0.9rem", opacity: 0.7 }}>
              © Copyright 2026 Pentaclay. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
