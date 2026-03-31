import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Footer from "../components/Footer2"
const ContactHero = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
  };
const contactMethods = [
    {
      title: "Email",
      description:
        "Have a question or need assistance? Reach out to us via email",
      actionText: "hello@pentaclay.com",
      link: "mailto:hello@pentaclay.com",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="currentColor"
          viewBox="0 0 256 256"
        >
          <path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM98.71,128,40,181.81V74.19Zm11.84,10.85,12,11.05a8,8,0,0,0,10.82,0l12-11.05,58,53.15H52.57ZM157.29,128,216,74.18V181.82Z"></path>
        </svg>
      ),
    },
    {
      title: "Call Us",
      description: "Get instant help from our team—no waiting, no hassle.",
      actionText: "+99 1234 5478",
      link: "tel:+9912345478",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="currentColor"
          viewBox="0 0 256 256"
        >
          <path d="M231.88,175.08A56.26,56.26,0,0,1,176,224C96.6,224,32,159.4,32,80A56.26,56.26,0,0,1,80.92,24.12a16,16,0,0,1,16.62,9.52l21.12,47.15,0,.12A16,16,0,0,1,117.39,96c-.18.27-.37.52-.57.77L96,121.45c7.49,15.22,23.41,31,38.83,38.51l24.34-20.71a8.12,8.12,0,0,1,.75-.56,16,16,0,0,1,15.17-1.4l.13.06,47.11,21.11A16,16,0,0,1,231.88,175.08Z"></path>
        </svg>
      ),
    },
    {
      title: "Visit Us",
      description:
        "We’d love to welcome you to our headquarters — stop by for a chat",
      actionText: "See on Google Map",
      link: "https://www.google.ca/maps/",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="currentColor"
          viewBox="0 0 256 256"
        >
          <path d="M124,175a8,8,0,0,0,7.94,0c2.45-1.41,60-35,60-94.95A64,64,0,0,0,64,80C64,140,121.58,173.54,124,175ZM128,56a24,24,0,1,1-24,24A24,24,0,0,1,128,56ZM240,184c0,31.18-57.71,48-112,48S16,215.18,16,184c0-14.59,13.22-27.51,37.23-36.37a8,8,0,0,1,5.54,15C42.26,168.74,32,176.92,32,184c0,13.36,36.52,32,96,32s96-18.64,96-32c0-7.08-10.26-15.26-26.77-21.36a8,8,0,0,1,5.54-15C226.78,156.49,240,169.41,240,184Z"></path>
        </svg>
      ),
    },
];


    return (
      <div>
        <section
          className="py-5 pt-0 reveal-on-scroll"
          style={{ backgroundColor: "#fcfcfc" }}
        >
          <div className="container py-lg-5">
            <div className="mb-5">
              <span
                className="badge rounded-pill mb-3 px-3 py-2"
                style={{
                  border: "1px solid #e4e4e4",
                  color: "#082228",
                  fontWeight: "400",
                  fontSize: "0.9rem",
                }}
              >
                [Get In Touch]
              </span>

              <h1
                className="display-3 fw-bold mb-4"
                style={{
                  color: "#082228",
                  maxWidth: "850px",
                  letterSpacing: "-0.02em",
                }}
              >
                Reach Out & Let Nature’s <br />
                <span
                  style={{
                    fontFamily: "Playfair Display, serif",
                    fontStyle: "italic",
                    fontWeight: "600",
                  }}
                >
                  Revival Begin
                </span>
              </h1>

              <p
                className="lead mb-0"
                style={{ color: "#033040", maxWidth: "550px", opacity: 0.9 }}
              >
                Have a question, need a quote, or want to schedule a visit?
                Reach out — we’d love to hear from you.
              </p>
            </div>

            <div className="row g-5">
              <div className="col-lg-6">
                <div
                  className="h-100 rounded-4 overflow-hidden shadow-sm"
                  style={{ minHeight: "500px" }}
                >
                  <img
                    src="https://framerusercontent.com/images/RGtMzjRPjtGtBFRDzWhP62HKks.jpg"
                    alt="Nature Revival"
                    className="w-100 h-100"
                    style={{ objectFit: "cover" }}
                  />
                </div>
              </div>
              <div className="col-lg-6">
                <form onSubmit={handleSubmit} className="ps-lg-4">
                  <div className="mb-3">
                    <input
                      type="text"
                      name="name"
                      className="form-control form-control-lg rounded-pill px-4 shadow-none"
                      placeholder="Full Name*"
                      required
                      onChange={handleChange}
                      style={{ border: "1px solid #e4e4e4", fontSize: "1rem" }}
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="email"
                      name="email"
                      className="form-control form-control-lg rounded-pill px-4 shadow-none"
                      placeholder="Email Address*"
                      required
                      onChange={handleChange}
                      style={{ border: "1px solid #e4e4e4", fontSize: "1rem" }}
                    />
                  </div>

                  <div className="row g-3 mb-3">
                    <div className="col-md-6">
                      <input
                        type="tel"
                        name="phone"
                        className="form-control form-control-lg rounded-pill px-4 shadow-none"
                        placeholder="Phone Number*"
                        required
                        onChange={handleChange}
                        style={{
                          border: "1px solid #e4e4e4",
                          fontSize: "1rem",
                        }}
                      />
                    </div>
                    <div className="col-md-6">
                      <select
                        name="service"
                        className="form-select form-select-lg rounded-pill px-4 shadow-none"
                        required
                        onChange={handleChange}
                        style={{
                          border: "1px solid #e4e4e4",
                          fontSize: "1rem",
                          color: "#6c757d",
                        }}
                      >
                        <option value="" disabled selected>
                          Service Interested In
                        </option>
                        <option value="Fertilization">
                          Fertilization & Weed Control
                        </option>
                        <option value="Cleanups">Seasonal Cleanups</option>
                        <option value="Garden Design">
                          Garden Design & Planting
                        </option>
                        <option value="Lawn Mowing">Lawn Mowing</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-3">
                    <textarea
                      name="message"
                      className="form-control form-control-lg rounded-4 px-4 shadow-none"
                      rows="4"
                      placeholder="Your Message"
                      onChange={handleChange}
                      style={{ border: "1px solid #e4e4e4", fontSize: "1rem" }}
                    ></textarea>
                  </div>

                  <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        name="agree"
                        id="termsCheck"
                        required
                        onChange={handleChange}
                      />
                      <label
                        className="form-check-label ms-1"
                        htmlFor="termsCheck"
                        style={{ color: "#033040", fontSize: "0.95rem" }}
                      >
                        I accept the terms and conditions
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="btn btn-lg rounded-pill d-flex align-items-center justify-content-between gap-3 px-4 py-2"
                      style={{
                        backgroundColor: "#033040",
                        color: "#a9ffca",
                        border: "none",
                      }}
                    >
                      <span className="fw-bold px-2">Send</span>
                      <div
                        className="rounded-circle d-flex align-items-center justify-content-center"
                        style={{
                          backgroundColor: "#a9ffca",
                          width: "35px",
                          height: "35px",
                          transform: "rotate(-45deg)",
                        }}
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 256 256"
                          fill="#033040"
                        >
                          <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z" />
                        </svg>
                      </div>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
        <section
          className="py-5 pt-0 reveal-on-scroll"
          style={{ backgroundColor: "#ffffff" }}
        >
          <div className="container py-lg-4">
            <div className="mb-5 text-start">
              <h2
                className="display-4 fw-medium mb-3"
                style={{ color: "#082228", letterSpacing: "-0.01em" }}
              >
                Need More{" "}
                <span
                  style={{
                    fontFamily: "Playfair Display, serif",
                    fontStyle: "italic",
                  }}
                >
                  Help?
                </span>
              </h2>
              <p
                className="fs-5"
                style={{ color: "#033040", maxWidth: "600px" }}
              >
                Reach out to our support team anytime — we're just a message
                away.
              </p>
            </div>

            <div className="row g-4">
              {contactMethods.map((item, index) => (
                <div key={index} className="col-12 col-md-4">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-decoration-none h-100 d-flex flex-column p-4 justify-content-between transition-card"
                    style={{
                      backgroundColor: "#f6f6f6",
                      borderRadius: "20px",
                      minHeight: "260px",
                      transition: "transform 0.2s ease-in-out",
                    }}
                  >
                    <div>
                      <div
                        className="d-flex align-items-center justify-content-center mb-4"
                        style={{
                          backgroundColor: "#ffffff",
                          width: "56px",
                          height: "56px",
                          borderRadius: "100px",
                          color: "#033040",
                        }}
                      >
                        {item.icon}
                      </div>
                      <h5 className="fw-bold mb-2" style={{ color: "#082228" }}>
                        {item.title}
                      </h5>
                      <p
                        style={{
                          color: "#033040",
                          fontSize: "0.95rem",
                          lineHeight: "1.5",
                        }}
                      >
                        {item.description}
                      </p>
                    </div>
                    <div
                      className="mt-4 pt-2 border-top"
                      style={{ borderColor: "rgba(0,0,0,0.05) !important" }}
                    >
                      <h6
                        className="mb-0 fw-bold"
                        style={{ color: "#033040", opacity: 0.8 }}
                      >
                        {item.actionText}
                      </h6>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>

          <style>{`
        .transition-card:hover {
          transform: translateY(-5px);
          background-color: #f0f0f0 !important;
        }
      `}</style>
        </section>

        <section>
          <div className="container-fluid p-0 reveal-on-scroll">
            <div
              className="ratio ratio-16x9 shadow rounded overflow-hidden position-relative"
              style={{ height: "450px", width: "100%" }}
            >
              <iframe
                title="Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937611435!2d-73.98731968459391!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480293%3A0x51174707025994b4!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1679000000000!5m2!1sen!2sus"
                style={{opacity:"2.5"}}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
              <div
                className="position-absolute "
                style={{ top: "10px", right: "10px", zIndex: 10 }}
              >
                {/* <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm shadow-lg d-flex align-items-center"
                >
                  <i className="bi bi-geo-alt-fill me-2"></i>{" "}
                  Get Directions
                </a> */}
              </div>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    );
};

export default ContactHero;
