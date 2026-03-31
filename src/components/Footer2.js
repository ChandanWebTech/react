import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  Instagram,
  Facebook,
  Tiktok,
  Twitter,
  ArrowUpRight,
} from "react-bootstrap-icons";
import { Link } from "react-router-dom";

const Footer = () => {
  const footerStyle = {
    backgroundColor: "#033040",
    color: "rgba(233, 240, 243, 0.8)",
    padding: "80px 0 40px 0",
    fontFamily: '"Playfair Display", serif;',
  };

  const navLinkStyle = {
    color: "rgba(233, 240, 243, 0.8)",
    textDecoration: "none",
    fontSize: "1rem",
    fontWeight: "400",
    transition: "0.3s ease",
  };

  const subscribeLinkStyle = {
    backgroundColor: "#a9ffca",
    color: "#6f7e83",
    borderRadius: "50px",
    padding: "6px 6px 6px 20px",
    display: "inline-flex",
    alignItems: "center",
    gap: "12px",
    fontWeight: "600",
    textDecoration: "none",
    fontSize: "1rem",
  };

  const socialCircle = {
    width: "38px",
    height: "38px",
    border: "1px solid rgba(233, 240, 243, 0.4)",
    borderRadius: "50%",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    color: "rgba(233, 240, 243, 0.8)",
    marginLeft: "12px",
    textDecoration: "none",
    transition: "0.3s",
  };

  
  return (
    <footer style={footerStyle}>
      <Container fluid className="px-lg-5 reveal-on-scroll">
        <Row className="mb-5 pb-5 align-items-center">
          <Col lg={7}>
            <h2
              style={{
                fontSize: "3.2rem",
                color: "#fff",
                fontWeight: "500",
                lineHeight: "1.1",
              }}
            >
              Subscribe to Our <br />
              <span style={{ fontFamily: "serif", fontStyle: "italic" }}>
                Newsletter
              </span>
            </h2>
          </Col>
          <Col lg={5} className="mt-4 mt-lg-0">
            <div
              className="d-flex align-items-center border rounded-pill p-1"
              style={{ borderColor: "rgba(233, 240, 243, 0.3)" }}
            >
              <input
                type="email"
                placeholder="Enter your email address"
                className="bg-transparent border-0 flex-grow-1 ps-4 shadow-none"
                style={{ outline: "none", fontSize: "1.2rem" }}
              />
              <Link to="/subscribe" style={subscribeLinkStyle}>
                Subscribe
                <div
                  className="bg-dark rounded-circle d-flex align-items-center justify-content-center"
                  style={{ width: "32px", height: "32px" }}
                >
                  <ArrowUpRight size={16} color="#a9ffca" />
                </div>
              </Link>
            </div>
          </Col>
        </Row>

        <Row className="gy-4">
          <Col lg={5}>
            <img
              src="https://framerusercontent.com/images/zgbXLuagVpLegcZtRrXuzsRlZI.png"
              alt="Logo"
              style={{ height: "40px", marginBottom: "25px" }}
            />
            <p style={{ maxWidth: "380px", lineHeight: "1.6" }}>
              We’re dedicated to making your outdoors look its best. From
              regular lawn mowing to complete garden care.
            </p>
          </Col>

          <Col xs={6} md={4} lg={2}>
            <h6 className="text-white fw-bold mb-4">NAVIGATION</h6>
            <div className="d-flex flex-column gap-2">
              <Link to="/" style={navLinkStyle}>
                Home v1
              </Link>
              <Link to="/home-v2" style={navLinkStyle}>
                Home v2
              </Link>
              <Link to="/pricing" style={navLinkStyle}>
                Pricing
              </Link>
              <Link to="/projects" style={navLinkStyle}>
                Projects
              </Link>
            </div>
          </Col>

          <Col xs={6} md={3} lg={2}>
            <h6 className="text-white fw-bold mb-4">COMPANY</h6>
            <div className="d-flex flex-column gap-2">
              <Link to="/service" style={navLinkStyle}>
                Services
              </Link>
              <Link to="/about" style={navLinkStyle}>
                About Us
              </Link>
              <Link to="/contact" style={navLinkStyle}>
                Contact
              </Link>
              <Link to="/blog" style={navLinkStyle}>
                Blog
              </Link>
            </div>
          </Col>

          <Col xs={6} md={3} lg={2}>
            <h6 className="text-white fw-bold mb-4">LEGAL</h6>
            <div className="d-flex flex-column gap-2">
              <Link to="/privacy" style={navLinkStyle}>
                Privacy
              </Link>
              <Link to="/changelog" style={navLinkStyle}>
                Changelog
              </Link>
              <Link to="/404" style={navLinkStyle}>
                404
              </Link>
            </div>
          </Col>
        </Row>

        <Row
          className="mt-5 pt-4 border-top align-items-center"
          style={{ borderColor: "rgba(255,255,255,0.1)" }}
        >
          <Col md={6} className="text-center text-md-start mb-3 mb-md-0">
            <p className="mb-0" style={{ fontSize: "0.9rem", opacity: 0.7 }}>
              © Copyright 2026 Pentaclay. All rights reserved.
            </p>
          </Col>
          <Col
            md={6}
            className="d-flex justify-content-center justify-content-md-end align-items-center gap-3"
          >
            <div className="d-flex">
              <a href="https://instagram.com" style={socialCircle}>
                <Instagram size={16} />
              </a>
              <a href="https://facebook.com" style={socialCircle}>
                <Facebook size={16} />
              </a>
              <a href="https://tiktok.com" style={socialCircle}>
                <Tiktok size={16} />
              </a>
              <a href="https://twitter.com" style={socialCircle}>
                <Twitter size={16} />
              </a>
            </div>
            <Link to="/privacy" style={{ ...navLinkStyle, fontSize: "0.9rem" }}>
              Privacy Policy
            </Link>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
