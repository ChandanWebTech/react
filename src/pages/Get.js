import React from "react";
import { Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { ArrowRight } from "react-bootstrap-icons";

const CTASection = () => {
  const sectionStyle = {
    backgroundColor: "#24424d",
    padding: "80px 40px",
    position: "relative",
    overflow: "hidden",
    color: "#fff",
  };

  const bgImageStyle = {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundImage: `url('https://framerusercontent.com/images/1uDNdt7tP7rIp8PSBYR7gWWFY.png')`,
    backgroundSize: "cover",
    backgroundPosition: "center bottom",
    zIndex: 0,
  };

  const tagStyle = {
    display: "inline-block",
    padding: "6px 16px",
    borderRadius: "1000px",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    fontSize: "14px",
    fontWeight: "500",
    marginBottom: "20px",
    textTransform: "uppercase",
  };

  const titleStyle = {
    fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
    fontWeight: "600",
    lineHeight: "1.1",
    letterSpacing: "-0.02em",
    fontFamily: '"Geist", sans-serif',
  };

  const italicText = {
    fontFamily: '"Playfair Display", serif',
    fontStyle: "italic",
    fontWeight: "600",
  };

  const btnStyle = {
    backgroundColor: "#a9ffca",
    color: "#033040",
    padding: "12px 28px",
    borderRadius: "25px",
    textDecoration: "none",
    fontWeight: "700",
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "30px",
    transition: "transform 0.3s ease",
  };

  const statCardStyle = {
    backgroundColor: "#fff",
    borderRadius: "16px",
    padding: "20px",
    color: "#033040",
    maxWidth: "320px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
    position: "relative",
    zIndex: 2,
  };

  return (
      <section className="container-fluid" style={sectionStyle}>

        <div style={bgImageStyle}></div>

        <Row
          className="position-relative align-items-center"
          style={{ zIndex: 1 }}
        >
          <Col lg={8} >
            <div style={tagStyle}>[ Get in Touch ]</div>
            <h2 style={titleStyle}>
              Ready to Get <br></br> <span style={italicText}>Started</span>
            </h2>
            <p
              className="mt-3 opacity-75"
              style={{ maxWidth: "500px", fontSize: "1.1rem" }}
            >
              Let our expert team handle the hard work while you enjoy a lush,
              beautiful yard. Get in touch today for a free quote!
            </p>

            <Link to="/contact" style={btnStyle} className="hover-scale">
              Contact Us
              <div
                style={{
                  backgroundColor: "#033040",
                  borderRadius: "50%",
                  padding: "4px",
                  display: "flex",
                  color: "#a9ffca",
                }}
              >
                <ArrowRight size={18} style={{ transform: "rotate(-45deg)" }} />
              </div>
            </Link>
          </Col>

          <Col lg={4} className="d-none d-lg-block">
            <div style={statCardStyle} className="ms-auto">
              <img
                src="https://framerusercontent.com/images/Gbwt6wbmZg9y1kR6ilAx3HaXEc.png"
                alt="Work"
                className="w-100 rounded-3 mb-3"
                style={{ height: "120px", objectFit: "cover" }}
              />
              <div className="d-flex align-items-center gap-2 mb-2">
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    backgroundColor: "#033040",
                    borderRadius: "50%",
                  }}
                ></div>
                <h5 className="mb-0 fw-bold">10+ Years</h5>
              </div>
              <p className="small mb-0 opacity-75">
                We’ve spent over a decade perfecting our lawn and garden care
                techniques.
              </p>
            </div>
          </Col>
        </Row>
      </section>
  );
};

export default CTASection;
