import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Get from "../pages/Get";
import Footer2 from "../components/Footer2";
export default function About() {
  const sectionStyle = {
    padding: "120px 0 80px 0",
    backgroundColor: "#ffffff",
    color: "#082228",
    fontFamily: '"Geist", sans-serif',
  };

  const tagStyle = {
    display: "inline-block",
    padding: "6px 20px",
    borderRadius: "1000px",
    border: "1px solid #e4e4e4",
    fontSize: "14px",
    fontWeight: "500",
    marginBottom: "20px",
  };

  const cardStyle = {
    backgroundColor: "#f9f9f9",
    padding: "30px",
    borderRadius: "20px",
    border: "none",
    height: "100%",
  };
const missionValues = [
  "Providing dependable, high-quality lawn and garden care.",
  "Treating every outdoor space with precision and pride.",
  "Building trust through eco-friendly, honest service.",
];
  return (
    <div className="about-page">
      <section style={sectionStyle}>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span style={tagStyle}>Our Story</span>
              <h1 className="display-4 fw-bold mb-4">
                We Are Dedicated To <br />
                <span
                  style={{
                    fontStyle: "italic",
                    fontFamily: '"Playfair Display", serif',
                  }}
                >
                  Green Spaces
                </span>
              </h1>
              <p className="lead opacity-75 mb-4">
                Founded in 2015, Greenspire has grown from a small local team to
                a premier lawn care service provider. We believe every yard has
                the potential to be a masterpiece.
              </p>
              <div className="row g-3">
                <div className="col-6">
                  <h3 className="fw-bold mb-0">10+</h3>
                  <p className="small text-muted">Years Experience</p>
                </div>
                <div className="col-6">
                  <h3 className="fw-bold mb-0">5k+</h3>
                  <p className="small text-muted">Happy Clients</p>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <img
                src="https://framerusercontent.com/images/XyrnjudkARGrjn0jGV4PivZWnqk.png"
                alt="About Us"
                className="img-fluid rounded-4 shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold">Our Mission</h2>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div style={cardStyle}>
                <h4>Quality First</h4>
                <p className="text-muted">
                  We never compromise on the quality of tools or the precision
                  of our work.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div style={cardStyle}>
                <h4>Eco-Friendly</h4>
                <p className="text-muted">
                  Using sustainable methods to keep your lawn healthy and the
                  planet safe.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div style={cardStyle}>
                <h4>Reliability</h4>
                <p className="text-muted">
                  We show up on time, every time. You can count on our
                  professional team.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        style={{ backgroundColor: "#ffffff", color: "#082228" }}
      >
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <div className="mb-4">
                <span
                  className="badge rounded-pill px-3 py-2 mb-3"
                  style={{
                    border: "1px solid #e4e4e4",
                    color: "#082228",
                    fontWeight: "400",
                  }}
                >
                  Our Mission
                </span>

                <h2
                  className="display-5 fw-medium mb-4"
                  style={{ fontFamily: "Geist, sans-serif" }}
                >
                  Growing Beauty Through Honest, <br />
                  <span
                    style={{
                      fontFamily: "Playfair Display, serif",
                      fontStyle: "italic",
                    }}
                  >
                    Reliable Care
                  </span>
                </h2>

                <p
                  className="lead mb-5 text-muted"
                  style={{ fontSize: "1.1rem" }}
                >
                  To provide dependable, eco-conscious lawn and garden care that
                  enhances curb appeal, supports healthy growth, and gives our
                  clients more time.
                </p>

                <div className="mb-5">
                  {missionValues.map((value, index) => (
                    <div
                      key={index}
                      className="py-3 border-bottom"
                      style={{ borderColor: "#e4e4e4 !important" }}
                    >
                      <p className="mb-0 fw-normal">{value}</p>
                    </div>
                  ))}
                </div>

                <a
                  href="/pricing"
                  className="btn d-inline-flex align-items-center px-4 py-2 rounded-pill shadow-sm"
                  style={{
                    backgroundColor: "#a9ffca",
                    color: "#033040",
                    fontWeight: "500",
                    border: "none",
                  }}
                >
                  Learn More
                  <span
                    className="ms-3 d-flex align-items-center justify-content-center rounded-circle"
                    style={{
                      backgroundColor: "#033040",
                      width: "32px",
                      height: "32px",
                    }}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 256 256"
                      fill="#a9ffca"
                      style={{ transform: "rotate(-45deg)" }}
                    >
                      <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="rounded-4 overflow-hidden shadow-lg">
                <img
                  src="https://framerusercontent.com/images/Oz3LWVOu2MFm9W2uXLEPzWGjQ.png"
                  alt="Professional lawn service"
                  className="img-fluid w-100"
                  style={{ Height: "400px", objectFit: "cover" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <Get />
      <Footer2 />
    </div>
  );
}
