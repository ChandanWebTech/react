import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Footer from "../components/Footer";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { Leaf, Shield, Recycle } from "lucide-react";
import { motion } from "framer-motion";
const HomeV2 = () => {
  const [, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const heroSectionStyle = {
    position: "relative",
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundImage: `url('https://framerusercontent.com/images/NLrIF9BZk7lEL2G8tP2LfGuWd0.png')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    color: "white",
    textAlign: "center",
    paddingTop: "80px",
  };

  const overlayStyle = {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    zIndex: 1,
  };
  const avatars = [
    "https://framerusercontent.com/images/MAWeF3IPz5QTPrkMky6VRp7g.png",
    "https://framerusercontent.com/images/U5Jdlbl1TdJMbYKRs8PDCxCKzI.png",
    "https://framerusercontent.com/images/dEFX65jF7Mke6CrT2cp2cGp8qos.png",
    "https://framerusercontent.com/images/bpGDNt0KbMYv9AT6iCfPHnuZXaI.jpg",
  ];
  const logos = [
    "https://framerusercontent.com/images/kUbG4P2yPhDfwHB3dDLbNe8a58.png",
    "https://framerusercontent.com/images/lM2tWhRVyIHwtBS1krtJPfQPcrg.png",
    "https://framerusercontent.com/images/POmU7WcgHvVwpzwhL8xDuoQ.png",
    "https://framerusercontent.com/images/crTAHJayjgZh61wA49KLvitAAU.png",
    "https://framerusercontent.com/images/50rYQ7FAnRnPNbRUKhBvEt6FCM.png",
    "https://framerusercontent.com/images/XmFVfefJOlXYAbOzyKkrMLQwtx4.png",
  ];
  const [activeIndex, setActiveIndex] = useState(4);

  const services = [
    {
      title: "Fertilization & Weed Control",
      desc: "Custom nutrient programs and effective weed management to keep your lawn thick, green, and healthy all year.",
      img: "https://framerusercontent.com/images/NMlGLnaLrZZZOwWXhq50HxN3t8.png",
      link: "#",
    },
    {
      title: "Lawn Mowing",
      desc: "Precision cutting at the height for your specific grass type, including professional edging and clipping removal.",
      img: "https://framerusercontent.com/images/rfrgCNS8MH3okrkQjaqyYVusJA.png",
      link: "#",
    },
    {
      title: "Hedge Trimming",
      desc: "Expert pruning and shaping of hedges and shrubs to maintain structural integrity and aesthetic appeal.",
      img: "https://framerusercontent.com/images/osZVLmAEygdzreASVCuImmJK0I.png",
      link: "#",
    },
    {
      title: "Seasonal Cleanups",
      desc: "Comprehensive leaf removal, debris clearing, and garden prep to transition your property through the seasons.",
      img: "https://framerusercontent.com/images/01Oponv8lKs63OBoG88WlpK3tk.png",
      link: "#",
    },
    {
      title: "Garden Design & Planting",
      desc: "Designed around your yard and lifestyle, we take care of everything from regular mowing to seasonal garden makeovers.",
      img: "https://framerusercontent.com/images/dh4fORZepxgevEUxypMSaTYfI.png",
      link: "#",
    },
  ];
 const values = [
   {
     title: "Quality First",
     text: "We don’t just finish the job",
     icon: <Shield size={18} />,
     img: "https://framerusercontent.com/images/3SzQ7bsaOzkL0RdVfMxiYW6Dg.jpg",
     top: "10%",
     left: "5%",
   },
   {
     title: "Reliability",
     text: "We don’t just finish the job",
     icon: <Leaf size={18} />,
     img: "https://framerusercontent.com/images/jEqajlkkjjJHmlSVzjgIyjMvIvI.jpg",
     top: "40%",
     left: "25%",
   },
   {
     title: "Sustainability",
     text: "We don’t just finish the job",
     icon: <Recycle size={18} />,
     img: "https://framerusercontent.com/images/q1nrIFVFqxY4VjdAKtLR6Rb3Y.png",
     top: "70%",
     left: "5%",
   },
 ];
  return (
    <div className="home-v2-wrapper">
      <section style={heroSectionStyle}>
        <div style={overlayStyle}></div>

        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div className="row justify-content-center reveal-on-scroll">
            <div className="col-lg-10">
              <p
                className="text-uppercase mb-3"
                style={{ letterSpacing: "2px", color: "#a9ffca" }}
              >
                [ Lawn Mowing ]
              </p>
              <h1
                style={{
                  fontSize: "clamp(40px, 8vw, 72px)",
                  fontWeight: "600",
                  lineHeight: "1.1",
                }}
              >
                Keep Your Lawn & <br />
                <span style={{ fontStyle: "italic", fontFamily: "serif" }}>
                  Perfect
                </span>{" "}
                Year-Round
              </h1>
              <p
                className="mt-4 mx-auto"
                style={{ maxWidth: "600px", opacity: 0.9, fontSize: "1.1rem" }}
              >
                Expert Lawn Mowing & Gardening Services, Customized to Suit Your
                Property’s Unique Needs.
              </p>

              <div className="mt-5 d-flex flex-wrap justify-content-center gap-3">
                <Link
                  to="/contact"
                  className="btn btn-lg rounded-pill px-5 py-3"
                  style={{
                    backgroundColor: "#a9ffca",
                    color: "#033040",
                    fontWeight: "bold",
                    border: "none",
                  }}
                >
                  Book Now ↗
                </Link>
                <Link
                  to="/contact"
                  className="btn btn-lg rounded-pill px-5 py-3 text-white"
                  style={{
                    backgroundColor: "rgba(233, 240, 243, 0.2)",
                    backdropFilter: "blur(10px)",
                    border: "none",
                  }}
                >
                  Free Estimate
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="py-5 reveal-on-scroll"
        style={{ backgroundColor: "#fff", color: "#082228" }}
      >
        <div className="container py-5 pt-0">
          <div className="row align-items-center">
            <div className="col-lg-8 ">
              <h2
                style={{
                  fontSize: "clamp(30px, 5vw, 52px)",
                  fontWeight: "500",
                }}
              >
                At{" "}
                <span style={{ fontStyle: "italic", fontFamily: "serif" }}>
                  Greenspire
                </span>{" "}
                we’ve been turning ordinary yards into thriving landscapes since
                2015.
              </h2>
            </div>
          </div>
        </div>
      </section>

      <section className="reveal-on-scroll">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-8">
              <div className="d-flex flex-column gap-4">
                <div className="d-flex align-items-center">
                  {avatars.map((url, index) => (
                    <div
                      key={index}
                      style={{
                        width: "50px",
                        height: "50px",
                        borderRadius: "50%",
                        border: "3px solid #fff",
                        overflow: "hidden",
                        marginLeft: index === 0 ? "0" : "-15px",
                        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                        position: "relative",
                        zIndex: avatars.length - index,
                      }}
                    >
                      <img
                        src={url}
                        alt="user"
                        className="w-100 h-100 object-fit-cover"
                      />
                    </div>
                  ))}
                </div>
                <div style={{ maxWidth: "500px" }}>
                  <p
                    style={{
                      fontSize: "1.25rem",
                      lineHeight: "1.6",
                      color: "#033040",
                      fontWeight: "400",
                    }}
                  >
                    We’ve been turning ordinary yards into thriving, beautiful
                    landscapes since 2015. Whether it's regular mowing, seasonal
                    cleanups, or complete garden makeovers — we’re here to help
                    you grow something amazing.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div
                style={{
                  overflow: "hidden",
                  height: "350px",
                  width: "100%",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.05)",
                }}
              >
                <img
                  src="https://framerusercontent.com/images/Y81mkvoLlsUARKKnVcQpHDoP6Xs.jpg"
                  alt="Landscape"
                  className="w-100 h-100 object-fit-cover"
                />
              </div>
            </div>
          </div>
          <div className="text-center pt-5 mb-5">
            <div className="logo-marquee-container">
              <div className="logo-marquee-inner">
                {[...logos, ...logos].map((src, index) => (
                  <img
                    key={index}
                    src={src}
                    alt="Client Logo"
                    className="mx-4 logo-img"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="py-5 reveal-on-scroll  "
        style={{ backgroundColor: "#fff" }}
      >
        <div className="container">
          <div className="row g-4 align-items-stretch">
            <div className="col-lg-7 d-flex flex-column justify-content-between">
              <div className="mb-4">
                <span
                  className="badge rounded-pill px-3 py-2 mb-4"
                  style={{
                    border: "1px solid #e4e4e4",
                    color: "#082228",
                    fontWeight: "500",
                    fontSize: "0.85rem",
                  }}
                >
                  [About Us]
                </span>
                <h2
                  className="display-5 fw-medium mb-0"
                  style={{
                    color: "#082228",
                    lineHeight: "1.2",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Dedicated to Transforming Lawns and Gardens with Care{" "}
                  <span
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontStyle: "italic",
                    }}
                  >
                    Craftsmanship
                  </span>
                </h2>
              </div>

              <div className="row g-4 mt-2">
                <div className="col-md-5">
                  <div
                    className="position-relative overflow-hidden rounded-4 p-4 d-flex align-items-end shadow-sm"
                    style={{ height: "220px" }}
                  >
                    <img
                      src="https://framerusercontent.com/images/igJPNioRcsiTwifC0ErRKxioJk.png"
                      alt="projects"
                      className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
                      style={{ zIndex: 0, filter: "brightness(0.9)" }}
                    />
                    <div className="position-relative z-1 text-white">
                      <h3
                        className="mb-1 fw-bold display-6"
                        style={{ letterSpacing: "-1px" }}
                      >
                        1,200+
                      </h3>
                      <p
                        className="mb-0 opacity-100 small fw-medium"
                        style={{ lineHeight: "1.3" }}
                      >
                        Over 1,200+ projects completed—each one crafted.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-md-7 d-flex flex-column justify-content-center">
                  <p
                    className="mb-4"
                    style={{
                      color: "#033040",
                      opacity: 0.8,
                      fontSize: "1.05rem",
                      lineHeight: "1.6",
                    }}
                  >
                    We take pride in delivering tailored solutions that match
                    your space, style, and schedule. Whether it's regular
                    mowing, seasonal cleanups, or complete garden makeovers.
                  </p>
                  <div>
                    <a
                      href="/about"
                      className="btn btn-dark rounded-pill px-4 py-2 d-inline-flex align-items-center gap-3 shadow-sm"
                      style={{
                        backgroundColor: "#033040",
                        border: "none",
                        transition: "all 0.3s ease",
                      }}
                    >
                      <span style={{ color: "#a9ffca", fontWeight: "600" }}>
                        More About Us
                      </span>
                      <div
                        style={{
                          backgroundColor: "#a9ffca",
                          borderRadius: "50%",
                          width: "32px",
                          height: "32px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 256 256"
                          fill="#033040"
                          style={{ transform: "rotate(-45deg)" }}
                        >
                          <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"></path>
                        </svg>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-5 mt-4 mt-lg-0">
              <div
                className="rounded-4 overflow-hidden h-100 shadow-sm"
                style={{ minHeight: "400px" }}
              >
                <img
                  src="https://framerusercontent.com/images/ZihnzgWgTHZBXEeEO9wGZK2cv0.png"
                  alt="About Us Gardening"
                  className="w-100 h-100 object-fit-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 p-5 position-relative">
        <div
          className="position-absolute reveal-on-scroll top-0 start-0 w-100 h-100"
          style={{ backgroundColor: "rgba(255,255,255,0.1)", zIndex: 0 }}
        ></div>

        <div
          className="container py-5 pt-0 p-5 reveal-on-scroll position-relative"
          style={{ zIndex: 1 }}
        >
          <div className="bg-white rounded-5 shadow-lg p-4 p-md-5">
            <div className="mb-5">
              <span
                className="text-uppercase"
                style={{
                  fontSize: "14px",
                  letterSpacing: "1px",
                  color: "#082228",
                  fontWeight: "600",
                }}
              >
                [Our Services]
              </span>
            </div>

            <div className="row g-5 align-items-start">
              <div className="col-lg-7">
                <div style={{ borderTop: "1px solid #E5E7EB" }}>
                  {services.map((service, index) => {
                    const isActive = activeIndex === index;
                    return (
                      <div
                        key={index}
                        className="py-4"
                        onClick={() => setActiveIndex(index)}
                        style={{
                          cursor: "pointer",
                          borderBottom: "1px solid #E5E7EB",
                          transition: "all 0.4s ease",
                        }}
                      >
                        <div className="d-flex align-items-center gap-4">
                          <div
                            style={{
                              width: "44px",
                              height: "44px",
                              borderRadius: "50%",
                              backgroundColor: isActive ? "#082228" : "#F3F4F6",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                              transition: "0.3s",
                            }}
                          >
                            {isActive ? (
                              <Minus
                                size={20}
                                color="#C1FF72"
                                strokeWidth={2.5}
                              />
                            ) : (
                              <Plus
                                size={20}
                                color="#082228"
                                strokeWidth={2.5}
                              />
                            )}
                          </div>

                          <h3
                            className="mb-0"
                            style={{
                              fontSize: "clamp(18px, 4vw, 24px)",
                              fontWeight: "600",
                              color: "#082228",
                              letterSpacing: "-0.5px",
                            }}
                          >
                            {service.title}
                          </h3>
                        </div>

                        <div
                          className="overflow-hidden"
                          style={{
                            maxHeight: isActive ? "300px" : "0",
                            opacity: isActive ? "1" : "0",
                            transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                            paddingLeft: "76px",
                          }}
                        >
                          <div className="pt-3">
                            <p
                              className="mb-4"
                              style={{
                                color: "#4B5563",
                                fontSize: "16px",
                                lineHeight: "1.6",
                                maxWidth: "480px",
                              }}
                            >
                              {service.desc}
                            </p>

                            <a
                              href={service.link}
                              className="btn d-inline-flex align-items-center gap-2 p-1 pe-3 rounded-pill shadow-sm"
                              style={{
                                backgroundColor: "#F3F4F6",
                                color: "#082228",
                                fontWeight: "600",
                                fontSize: "14px",
                                textDecoration: "none",
                              }}
                            >
                              <div
                                className="rounded-circle d-flex align-items-center justify-content-center"
                                style={{
                                  width: "32px",
                                  height: "32px",
                                  backgroundColor: "#082228",
                                }}
                              >
                                <ArrowUpRight size={16} color="#C1FF72" />
                              </div>
                              See Details
                            </a>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="col-lg-5 d-none d-lg-block">
                <div className="position-sticky" style={{ top: "40px" }}>
                  <div
                    style={{
                      borderRadius: "24px",
                      overflow: "hidden",
                      height: "480px",
                      backgroundColor: "#F3F4F6",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                    }}
                  >
                    <img
                      src={services[activeIndex].img}
                      alt={services[activeIndex].title}
                      className="w-100 h-100"
                      style={{
                        objectFit: "cover",
                        transition: "opacity 0.4s ease-in-out",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5" style={{ backgroundColor: "#fff" }}>
        <div className="container py-lg-5">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="pe-lg-4">
                <span className="text-muted mb-3 d-block fw-medium small">
                  [Core Values]
                </span>
                <h2
                  className="display-4 fw-semibold mb-4"
                  style={{ color: "#082228", lineHeight: 1.2 }}
                >
                  Our Commitment to <br />
                  Quality{" "}
                  <span
                    className="fst-italic fw-normal"
                    style={{ fontFamily: "serif" }}
                  >
                    & Community
                  </span>
                </h2>

                <button
                  className="btn d-inline-flex align-items-center gap-3 px-4 py-2 rounded-pill mb-5"
                  style={{
                    backgroundColor: "#082228",
                    color: "#fff",
                    border: "none",
                  }}
                >
                  <span className="fw-medium">Learn More</span>
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center"
                    style={{
                      backgroundColor: "#a9ffca",
                      width: "32px",
                      height: "32px",
                    }}
                  >
                    <ArrowUpRight size={20} color="#082228" />
                  </div>
                </button>

                <div className="p-4 rounded-4 border shadow-sm bg-white mt-4">
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <div className="text-success">
                      <Leaf fill="currentColor" size={24} />
                    </div>
                    <span
                      className="fw-bold h5 mb-0"
                      style={{ color: "#082228" }}
                    >
                      GreenSpire
                    </span>
                  </div>
                  <p
                    className="h5 fw-bold mb-3"
                    style={{ color: "#082228", lineHeight: 1.4 }}
                  >
                    “Caring for Lawns Is What We Do — But Earning Your Trust Is
                    What We’re Proud Of.”
                  </p>
                  <p className="text-muted small mb-4">
                    When I started this business, my goal was simple: deliver
                    honest, high-quality lawn and garden care that makes people
                    feel proud of their outdoor spaces.
                  </p>
                  <div className="d-flex align-items-center gap-3">
                    <img
                      src="https://framerusercontent.com/images/VQjluMNywKhZ8T1UbafuyggOpg.png"
                      alt="Ben"
                      className="rounded-circle"
                      style={{ width: "45px", height: "45px" }}
                    />
                    <div>
                      <div
                        className="fw-bold mb-0"
                        style={{ color: "#082228" }}
                      >
                        Ben Ducket
                      </div>
                      <div className="small text-muted">Founder & CEO</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div
                className="position-relative rounded-4 overflow-hidden shadow-lg"
                style={{ height: "600px", width: "100%" }}
              >
                <img
                  src="https://framerusercontent.com/images/yy8pEj7hzpiMT5iYBFL9GX0zZU.png"
                  alt="Gardening Background"
                  className="w-100 h-100"
                  style={{ objectFit: "cover", filter: "brightness(0.9)" }}
                />
                {values.map((v, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.2 }}
                    className="position-absolute bg-white p-2 rounded-3 shadow-lg d-flex align-items-center gap-3"
                    style={{
                      top: v.top,
                      left: v.left,
                      width: "330px",
                      height:"100px",
                      zIndex: 10,
                    }}
                  >
                    <img
                      src={v.img}
                      alt={v.title}
                      className="rounded-2"
                      style={{
                        width: "120px",
                        height: "85px",
                        objectFit: "cover",
                      }}
                    />
                    <div className="flex-grow-1">
                      <div className="d-flex justify-content-between align-items-center">
                        <h6
                          className="mb-0 fw-bold"
                          style={{ fontSize: "14px" }}
                        >
                          {v.title}
                        </h6>
                        <div
                          className="p-1 rounded-circle bg-dark text-success d-flex"
                          style={{ scale: "0.8" }}
                        >
                          {v.icon}
                        </div>
                      </div>
                      <p
                        className="text-muted mb-0"
                        style={{ fontSize: "11px" }}
                      >
                        {v.text}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default HomeV2;
