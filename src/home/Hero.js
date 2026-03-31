import React, { useState, useEffect, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import CountUp from "react-countup";
import "./hero.css";
import Footer from "../components/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import {
  faShield,
  faSeedling,
  faClock,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
export default function Hero() {
  const [zoomed, setZoomed] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  useEffect(() => {
    setZoomed(true);
  }, []);
  const logos = [
    "https://framerusercontent.com/images/kUbG4P2yPhDfwHB3dDLbNe8a58.png",
    "https://framerusercontent.com/images/lM2tWhRVyIHwtBS1krtJPfQPcrg.png",
    "https://framerusercontent.com/images/POmU7WcgHvVwpzwhL8xDuoQ.png",
    "https://framerusercontent.com/images/crTAHJayjgZh61wA49KLvitAAU.png",
    "https://framerusercontent.com/images/50rYQ7FAnRnPNbRUKhBvEt6FCM.png",
    "https://framerusercontent.com/images/XmFVfefJOlXYAbOzyKkrMLQwtx4.png",
  ];
  const stats = [
    {
      num: 1200,
      suffix: "+",
      title: "Transforming yard",
      desc: "Into beautiful, thriving spaces across the city.",
    },
    {
      num: 10,
      suffix: "+",
      title: "Lawn Care Specialists",
      desc: "Expert Lawn & Garden Services Since 2015",
    },
    {
      num: 98,
      suffix: "%",
      title: "Customer Satisfaction",
      desc: "Trusted by Homeowners for Quality Service",
    },
    {
      num: 50,
      suffix: "+",
      title: "Multiple local areas",
      desc: "Serving Local Areas with Professional Care",
    },
  ];

  const cardStyle = {
    backgroundColor: "#ffffff",
    padding: "40px 20px",
    borderRadius: "16px",
    textAlign: "center",
    height: "100%",
    border: "1px solid rgba(0, 0, 0, 0.05)",
    transition: "all 0.3s ease",
    cursor: "default",
  };

  const numberStyle = {
    fontSize: "64px",
    fontWeight: "400",
    letterSpacing: "-3px",
    color: "#082228",
    marginBottom: "10px",
    lineHeight: "1",
    fontFamily: "sans-serif",
  };

  const titleStyle = {
    fontSize: "1.1rem",
    fontWeight: "700",
    color: "#082228",
    marginBottom: "8px",
  };

  const descStyle = {
    fontSize: "0.95rem",
    color: "#082228",
    opacity: "0.7",
    lineHeight: "1.5",
    marginBottom: "0",
  };

  const values = [
    "Every cut, trim, and plant is handled with precision and pride.",
    "On time, on point, and always professional.",
    "Healthy yards, safe methods, greener choices.",
    "Your satisfaction is our top priority—every visit, every time.",
  ];

  const sectionStyle = {
    backgroundColor: "#ffffff",
    padding: "100px 0",
    fontFamily: '"Geist", sans-serif',
    color: "#082228",
  };

  const tagStyle = {
    display: "inline-block",
    padding: "6px 20px",
    borderRadius: "1000px",
    border: "1px solid #e4e4e4",
    fontSize: "14px",
    fontWeight: "500",
    marginBottom: "24px",
  };

  const titleStyle1 = {
    fontSize: "52px",
    fontWeight: "500",
    lineHeight: "1.2",
    letterSpacing: "-0.01em",
    marginBottom: "24px",
  };

  const italicText = {
    fontFamily: '"Playfair Display", serif',
    fontStyle: "italic",
    fontWeight: "500",
  };

  const descriptionStyle = {
    fontSize: "18px",
    lineHeight: "1.6",
    opacity: "0.9",
    marginBottom: "40px",
  };

  const valueRowStyle = {
    padding: "20px 0",
    borderBottom: "1px solid #e4e4e4",
    fontSize: "16px",
    fontWeight: "500",
  };

  const buttonStyle = {
    backgroundColor: "#033040",
    color: "#a9ffca",
    padding: "14px 32px",
    borderRadius: "1000px",
    border: "none",
    fontSize: "16px",
    fontWeight: "600",
    marginTop: "40px",
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
    textDecoration: "none",
    transition: "all 0.3s ease",
  };

  const styles = {
    outerWrapper: {
      backgroundColor: "#ffffff",
      padding: "100px 0",
      fontFamily: '"Geist", sans-serif',
      paddingtop: "0px",
    },

    italicSerif: {
      fontFamily: '"Playfair Display", serif',
      fontStyle: "italic",
    },

    categoryTag: {
      display: "inline-block",
      padding: "6px 20px",
      borderRadius: "1000px",
      border: "1px solid #e4e4e4",
      fontSize: "14px",
      fontWeight: "500",
      marginBottom: "20px",
      color: "#082228",
    },

    primaryTitle: {
      fontSize: "60px",
      fontWeight: "500",
      color: "#082228",
      marginBottom: "60px",
      letterSpacing: "-0.03em",
      lineHeight: "1.1",
    },

    blockContainer: {
      borderRadius: "20px",
      overflow: "hidden",
      position: "relative",
      height: "500px",
      cursor: "pointer",
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-end",
      padding: "15px",
    },

    imgFrame: {
      position: "absolute",
      top: 0,
      left: 30,
      width: "85%",
      height: "85%",
      backgroundSize: "cover",
      backgroundPosition: "center",
      transition: "transform 0.6s ease",
      zIndex: 1,
      borderRadius: "16px",
      alignItems: "center",
    },
    darkCard: {
      position: "relative",
      zIndex: 2,
      backgroundColor: "#082228",
      borderRadius: "16px",
      padding: "30px",
      width: "85%",
      left: 28,
      bottom: 70,
      display: "flex",
      flexDirection: "column",
      textAlign: "left",
      transition: "height 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
      overflow: "hidden",
    },
    iconCircle: {
      width: "48px",
      height: "48px",
      backgroundColor: "#e9f0f3",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: "20px",
    },
    cardHeading: {
      color: "#a9ffca",
      fontSize: "20px",
      fontWeight: "500",
      marginBottom: "15px",
    },
    infoSnippet: {
      color: "rgba(233, 240, 243, 0.7)",
      fontSize: "16px",
      lineHeight: "1.5",
      transition: "all 0.4s ease",
      marginBottom: "20px",
    },
    navLinkBtn: {
      backgroundColor: "#a9ffca",
      color: "#033040",
      padding: "12px 24px",
      borderRadius: "1000px",
      textDecoration: "none",
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      fontSize: "15px",
      fontWeight: "600",
    },
  };

  const serviceItems = [
    {
      heading: "Lawn Health Inspection",
      detail:
        "Stay ahead of problems with routine checks for soil, pests, and turf condition — keeping your lawn resilient all year.",
      visual:
        "https://framerusercontent.com/images/b2sTX8wKcHCOCRPVmF2fLOdPs.png",
      url: "/services/lawn-health-inspection",
    },
    {
      heading: "Debris/Blow Cleanup",
      detail:
        "Enjoy a spotless lawn and outdoor space with complete post-service cleanup, leaving your garden tidy and presentable.",
      visual:
        "https://framerusercontent.com/images/XoPQXwdukJFqkjAc4JHFIK4POEc.png",
      url: "/services/debris-blow-cleanup",
    },
    {
      heading: "Grass Adjustment",
      detail:
        "Protect root health and maintain vibrancy with expert mowing height adjustments matched to each season’s conditions.",
      visual:
        "https://framerusercontent.com/images/2hTBTEGWfE6Ng4HLNZBCUH08xw.png",
      url: "/services/grass-height-adjustment",
    },
  ];

  const features = [
    {
      type: "image",
      url: "https://framerusercontent.com/images/E159FBVgeJwnS8uH1y3CRcjWBs.png",
    },
    {
      type: "content",
      title: "Tailored Lawn Solutions",
      description:
        "Crisp, defined edges that elevate your curb appeal and give your landscape a pristine look.",
      icon: faSeedling,
    },
    {
      type: "image",
      url: "https://framerusercontent.com/images/4o5woq7zsRmvlzePRSMa6XjckZ8.png",
    },
    {
      type: "content",
      title: "Fully Licensed & Insured",
      description:
        "Clean, sharp edges that enhance your curb appeal and keep your landscape looking polished.",
      icon: faShield,
    },
    {
      type: "image",
      url: "https://framerusercontent.com/images/E159FBVgeJwnS8uH1y3CRcjWBs.png",
    },
    {
      type: "content",
      title: "Reliable Scheduling",
      description:
        "We show up when we say we will. Dependable service you can set your watch to.",
      icon: faClock,
    },
    {
      type: "image",
      url: "https://framerusercontent.com/images/E159FBVgeJwnS8uH1y3CRcjWBs.png",
    },
    {
      type: "content",
      title: "Eco-Friendly Care",
      description:
        "Sustainable practices that keep your grass green without harming the local ecosystem.",
      icon: faHandshake,
    },
  ];
  const styles1 = {
    section: {
      backgroundColor: "#ffffff",
      fontFamily: '"Geist", sans-serif',
    },
    tag: {
      padding: "6px 20px",
      borderRadius: "1000px",
      border: "1px solid #e4e4e4",
      fontSize: "14px",
      fontWeight: "500",
      color: "#082228",
      display: "inline-block",
      textTransform: "uppercase",
      letterSpacing: "0.05em",
    },
    title: {
      color: "#082228",
      letterSpacing: "-0.02em",
    },
    italicSerif: {
      fontFamily: '"Playfair Display", serif',
      fontStyle: "italic",
    },
    card: {
      backgroundColor: "#f6f6f6",
      borderRadius: "24px",
      border: "none",
      transition: "transform 0.3s ease",
    },
    iconBox: {
      width: "56px",
      height: "56px",
      backgroundColor: "#ffffff",
      borderRadius: "50%",
      color: "#033040",
    },
    faIcon: {
      fontSize: "22px",
    },
    cardTitle: {
      fontSize: "20px",
      fontWeight: "600",
      color: "#082228",
      marginBottom: "12px",
      lineHeight: "1.3",
    },
    cardText: {
      fontSize: "15px",
      color: "#033040",
      opacity: 0.7,
      lineHeight: "1.6",
    },
    imageContainer: {
      borderRadius: "24px",
      overflow: "hidden",
      height: "100%",
      minHeight: "300px",
    },
    image: {
      objectFit: "cover",
      borderRadius: "24px",
    },
  };

  const galleryItems = [
    {
      title: "Tree Cutting",
      text: "A look at full-service jobs where we’ve handled mowing, planting, trimming, and more.",
      image:
        "https://framerusercontent.com/images/yHIiNgQXP9D7LHHkQCvY5s0g.png",
      gridClass: "col-lg-4 col-md-6",
    },
    {
      title: "Complete Yard Care",
      text: "Polished, sharp edges that boost your home’s curb appeal effortlessly.",
      image:
        "https://framerusercontent.com/images/E3PJDf962vucOApi44ox5ACrt7E.png",
      gridClass: "col-lg-4 col-md-6",
    },
    {
      title: "Flower Maze Trim",
      text: "Perfectly trimmed edges that make your outdoor space look neat and inviting.",
      image:
        "https://framerusercontent.com/images/0xDA8NvFa69mx5zL6eR2SZY6E.png",
      gridClass: "col-lg-4 col-md-12",
    },
    {
      title: "Garden Renovation",
      text: "Clean-cut edges that keep your landscape looking flawless year-round.",
      image:
        "https://framerusercontent.com/images/E3PJDf962vucOApi44ox5ACrt7E.png",
      gridClass: "col-12",
    },
  ];
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: targetRef });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-149%"]);
  const cards = [
    {
      id: 1,
      text: "They shaped all the hedges beautifully and made sure the yard was neat.",
      name: "Rahul solanki",
      img: "https://framerusercontent.com/images/Sp7rYfCx9r4dfsa9CIf662jqJU.png",
    },
    {
      id: 1,
      name: "Daniel Harper",
      text: "They trimmed all the hedges around my house with precision.",
      img: "https://framerusercontent.com/images/Y1EW6DgB9QUUtFWleqS19zxxc.png",
    },
    {
      id: 2,
      name: "Ethan Walker",
      text: "They shaped all the hedges beautifully and made sure the yard was neat.",
      img: "https://framerusercontent.com/images/BuhGZXzkr8l4NX2Vwx9jPPiYfQ.jpeg",
    },
    {
      id: 3,
      name: "Ishan Verma",
      text: "I schedule their seasonal cleanup regularly, and they always do a fantastic job.",
      img: "https://framerusercontent.com/images/Sp7rYfCx9r4dfsa9CIf662jqJU.png",
    },
    {
      id: 4,
      name: "Srihas Kapoor",
      text: "I use their seasonal cleanup service every few months, and they never disappoint.",
      img: "https://framerusercontent.com/images/NR772L11WVCmUJsPQgiWLyG0f0.jpeg",
    },
    {
      id: 2,
      name: "Ethan Walker",
      text: "They shaped all the hedges beautifully and made sure the yard was neat.",
      img: "https://framerusercontent.com/images/BuhGZXzkr8l4NX2Vwx9jPPiYfQ.jpeg",
    },
    {
      id: 2,
      name: "Ethan Walker",
      text: "They shaped all the hedges beautifully and made sure the yard was neat.",
      img: "https://framerusercontent.com/images/BuhGZXzkr8l4NX2Vwx9jPPiYfQ.jpeg",
    },
    {
      id: 2,
      name: "Ethan Walker",
      text: "They shaped all the hedges beautifully and made sure the yard was neat.",
      img: "https://framerusercontent.com/images/BuhGZXzkr8l4NX2Vwx9jPPiYfQ.jpeg",
    },
  ];
  const CheckIcon = ({ color }) => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 256 256"
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" />
    </svg>
  );
  const articles = [
    {
      title: "Top 7 Lawn Care Mistakes to Avoid This Season",
      desc: "Avoid lawn mistakes with tips and expert advice for healthy, vibrant grass.",
      tag: "Leaf Removal",
      image:
        "https://framerusercontent.com/images/zyp9pTLEYH5Asw1bNwCB20NdU.png",
      link: "/blog/lawn-mistakes",
    },
    {
      title: "How to Grow a Thriving Vegetable Garden Fast",
      desc: "Learn fast gardening tips to prep soil, water well, and boost your vegetable yield.",
      tag: "Hedge Trimming",
      image:
        "https://framerusercontent.com/images/aZngdt7QFVbSYweDrMh0WuNAcU.png",
      link: "/blog/vegetable-garden",
    },
    {
      title: "Top Gardening Secrets Every Beginner Should Know",
      desc: "Learn essential gardening tips—planting, watering, and care—for a healthy garden.",
      tag: "Lawn Mowing",
      image:
        "https://framerusercontent.com/images/eHeRh7DoM4wamQzxtIk9wgc8.png",
      link: "/blog/gardening-secrets",
    },
  ];
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    setIsSubmitted(true);
  };

  const sectionStyle1 = {
    position: "relative",
    minHeight: "100vh",
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundImage: `url('https://framerusercontent.com/images/YuwV4KtPhUc3xBi12aihcelB5x0.png?width=3600&height=1800')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    padding: "20px",
  };

  const cardStyle1 = {
    backgroundColor: "rgb(8, 34, 40)",
    backdropFilter: "blur(5px)",
    borderRadius: "24px",
    maxWidth: "500px",
    width: "100%",
    padding: "40px",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    color: "#fff",
  };

  const inputStyle1 = {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    borderRadius: "100px",
    color: "#fff",
    padding: "12px 20px",
  };
  const btnStyle = {
    backgroundColor: "#A9FFCA",
    color: "#033040",
    borderRadius: "100px",
    padding: "14px",
    fontWeight: "700",
    border: "none",
  };

  
  return (
    <div>
      <section
        className="hero-section d-flex align-items-center position-relative overflow-hidden"
        style={{
          minHeight: "100vh",
          color: "white",
          backgroundColor: "#033040",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: 0,
            transform: zoomed ? "scale(1.1)" : "scale(1)",
            transition: "transform 6s ease-out",
            backgroundImage: ` url('https://framerusercontent.com/images/fxFURo1BBltRugvaT8tinOirtY.png')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />

        <div
          className="container fadeInUp-animation pt-0 position-relative"
          style={{ zIndex: 1 }}
        >
          <div className="row">
            <div className="col-lg-8 pt-0">
              <span
                className="badge bg-transparent border border-white rounded-pill px-3 py-2 mb-4 text-uppercase fw-bold"
                style={{ letterSpacing: "0.1em" }}
              >
                [Lawn Mowing]
              </span>
              <h1
                className="display-2 fw-semibold mb-4"
                style={{ fontFamily: "Geist, sans-serif" }}
              >
                Bringing Life to <br /> Lawns &{" "}
                <span
                  style={{
                    fontFamily: "Playfair Display, serif",
                    fontStyle: "italic",
                  }}
                >
                  Gardens
                </span>
              </h1>

              <p className="lead mb-5 opacity-75" style={{ maxWidth: "600px" }}>
                Expert Lawn Mowing & Gardening Services, Customized to Suit Your
                Propertys Unique Needs — Because Every Outdoor Space Deserves
                Expert Care.
              </p>

              <div className="d-flex align-items-center gap-4">
                <a
                  href="/Pricing"
                  className="btn btn-lg rounded-pill px-4 py-3 fw-bold"
                  style={{
                    backgroundColor: "#a9ffca",
                    color: "#033040",
                    border: "none",
                  }}
                >
                  Get Started <i className="bi bi-arrow-right ms-2"></i>
                </a>
                <a
                  href="/project"
                  className="text-white text-decoration-none fw-semibold border-bottom border-2 pb-1"
                >
                  Explore Projects
                </a>
              </div>
            </div>
          </div>

          <div
            className="position-absolute bottom-0 end-0 m-4 p-4 rounded-4 shadow-lg d-none d-md-block"
            style={{
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <div className="d-flex align-items-center gap-3">
              <div>
                <h2 className="mb-0 fw-bold">5k+</h2>
                <p className="small mb-0 opacity-75">Satisfied Clients</p>
              </div>
              <div className="avatar-group d-flex">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="rounded-circle border border-2 border-dark overflow-hidden"
                    style={{
                      width: "40px",
                      height: "40px",
                      marginLeft: i === 1 ? "0" : "-15px",
                    }}
                  >
                    <img
                      src={`https://i.pravatar.cc/100?img=${i + 10}`}
                      alt="client"
                      className="w-100 h-100 object-fit-cover"
                    />
                  </div>
                ))}
                <div
                  className="rounded-circle bg-light text-dark d-flex align-items-center justify-content-center fw-bold"
                  style={{
                    width: "40px",
                    height: "40px",
                    marginLeft: "-15px",
                    fontSize: "10px",
                  }}
                >
                  +4.5k
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="about-us"
        className="py-5 reveal-on-scroll"
        style={{ backgroundColor: "#fff" }}
      >
        <div className="container">
          <div className="text-center mb-5">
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
          <div className="row mt-5 pt-lg-4 align-items-start">
            <div className="col-lg-3 mb-4">
              <span
                className="badge rounded-pill px-4 py-2 border text-dark fw-normal"
                style={{ borderColor: "#e4e4e4", fontSize: "0.9rem" }}
              >
                About Us
              </span>
              <h4 className=" mt-5 mb-4">
                Trusted by more than 5k+ satisfied clients
              </h4>
            </div>

            <div className="col-lg-9">
              <h2
                className="display-6 mb-4"
                style={{ color: "#082228", lineHeight: "1.3" }}
              >
                At{" "}
                <span
                  style={{
                    fontFamily: "Playfair Display, serif",
                    fontStyle: "italic",
                  }}
                >
                  Greenspire
                </span>{" "}
                we’ve been turning ordinary yards into thriving landscapes since
                2015, with 1,200+ completed projects. We take pride in
                delivering tailored solutions that match your space, style, and
                schedule.
              </h2>
              <p
                className="lead opacity-75 mt-4"
                style={{ color: "#033040", fontSize: "1.1rem" }}
              >
                Every successful outdoor transformation begins with a thoughtful
                conversation. During this first stage, our team takes the time
                to understand your goals, preferences, and pain points — whether
                you’re struggling with uneven growth, overgrown hedges, patchy
                turf, or a garden that simply needs a fresh start.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="reveal-on-scroll"
        style={{ backgroundColor: "#ffffff", padding: "80px 0  50px 0" }}
      >
        <div className="container">
          <div className="row g-4">
            {stats.map((item, index) => (
              <div className="col-12 col-md-6 col-lg-3" key={index}>
                <div
                  style={cardStyle}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-10px)";
                    e.currentTarget.style.borderColor = "#a9ffca";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.borderColor = "rgba(0, 0, 0, 0.05)";
                  }}
                >
                  <h2 style={numberStyle}>
                    <CountUp
                      end={item.num}
                      duration={3}
                      separator=","
                      suffix={item.suffix}
                      enableScrollSpy={true}
                      scrollSpyOnce={true}
                    />
                  </h2>
                  <div>
                    <h5 style={titleStyle}>{item.title}</h5>
                    <p style={descStyle}>{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        style={sectionStyle}
        id="core-values"
        className="p-5 pt-0 reveal-on-scroll"
      >
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-12 col-lg-6 ">
              <div className="p-5 pt-0">
                <img
                  src="https://framerusercontent.com/images/XyrnjudkARGrjn0jGV4PivZWnqk.png"
                  alt="Lawn Care"
                  style={{
                    width: "100%",
                    height: "650px",
                    objectFit: "cover",
                    borderRadius: "18px",
                  }}
                />
              </div>
            </div>
            <div className="col-12 col-lg-6 mt-0">
              <div className="ps-lg-4">
                <span style={tagStyle}>Core Values</span>

                <h2 style={titleStyle1}>
                  It’s Not Just <span style={italicText}>Lawn Care</span>
                </h2>

                <p style={descriptionStyle}>
                  We’ve been turning ordinary yards into thriving, beautiful
                  landscapes since 2015. Whether it's regular mowing, seasonal
                  cleanups, or complete garden makeovers — we’re here to help
                  you grow something amazing.
                </p>

                <div className="mt-4">
                  {values.map((text, index) => (
                    <div key={index} style={valueRowStyle}>
                      {text}
                    </div>
                  ))}
                </div>

                <a
                  href="/contact"
                  style={buttonStyle}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  Get Started
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 256 256"
                    fill="currentColor"
                  >
                    <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        style={styles1.outerWrapper}
        id="services-section"
        className="reveal-on-scroll"
      >
        <div className="container text-center">
          <span style={styles.categoryTag}>Our Services</span>
          <h2 style={styles.primaryTitle}>
            Services Designed To Keep <br /> Your{" "}
            <span style={styles.italicSerif}>Outdoors Thriving</span>
          </h2>

          <div className="row g-4 mt-2">
            {serviceItems.map((entry, idx) => (
              <div className="col-12 col-md-6 col-lg-4" key={idx}>
                <div
                  style={styles.blockContainer}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div
                    className="img-frame"
                    style={{
                      ...styles.imgFrame,
                      backgroundImage: `url(${entry.visual})`,
                      transform:
                        hoveredIndex === idx ? "scale(1.1)" : "scale(1)",
                    }}
                  />

                  <div
                    style={{
                      ...styles.darkCard,
                      height: hoveredIndex === idx ? "85%" : "140px",
                      borderRadius: "16px",
                    }}
                  >
                    <div style={styles.iconCircle}>
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 256 256"
                        fill="#082228"
                      >
                        <path
                          d="M232,104a88.1,88.1,0,0,1-88,88H136v40a8,8,0,0,1-16,0V192h-8a88.1,88.1,0,0,1-88-88c0-43.61,32.24-79.74,74.15-86.53A60,60,0,0,1,201.85,17.47,88.12,88.12,0,0,1,232,104Z"
                          opacity="0.2"
                        ></path>
                        <path d="M207.39,11.38A8,8,0,0,0,200,8a60,60,0,0,0-51.9,30.12A88.19,88.19,0,0,0,136,32h-8A88.1,88.1,0,0,0,40,120v72a8,8,0,0,0,8,8h80a88.1,88.1,0,0,0,88-88,88.35,88.35,0,0,0-8.61-38.62A60.09,60.09,0,0,0,207.39,11.38ZM128,48a72.08,72.08,0,0,1,72,72,72,72,0,0,1-3.69,22.81,59.9,59.9,0,0,0-36.16-36.16A72.08,72.08,0,0,1,160,34.25,44.11,44.11,0,0,1,189.7,50.3a8,8,0,1,0,12.6-9.8,60.1,60.1,0,0,0-48-24.38,72.3,72.3,0,0,1,4.42,16.51A8,8,0,0,0,165,40a72.08,72.08,0,0,1-37,65.3,8,8,0,0,0-4,7V184H56V120a72.08,72.08,0,0,1,72-72Z"></path>
                      </svg>
                    </div>

                    <h5 style={styles.cardHeading}>{entry.heading}</h5>
                    <div
                      style={{
                        ...styles.infoSnippet,
                        opacity: hoveredIndex === idx ? 1 : 0,
                        visibility: hoveredIndex === idx ? "visible" : "hidden",
                        transform:
                          hoveredIndex === idx
                            ? "translateY(0)"
                            : "translateY(20px)",
                      }}
                    >
                      {entry.detail}
                    </div>
                    <div
                      style={{
                        marginTop: "auto",
                        opacity: hoveredIndex === idx ? 1 : 0,
                        transition: "opacity 0.3s ease",
                      }}
                    >
                      <a href={entry.url} style={styles.navLinkBtn}>
                        See Details
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 256 256"
                          fill="currentColor"
                        >
                          <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"></path>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-2 reveal-on-scroll"
        style={styles1.section}
        id="choose-us"
      >
        <div className="container text-center">
          <div className="mb-5">
            <span style={styles1.tag}>Choose Us</span>
            <h2 className="mt-4 display-5 fw-medium" style={styles1.title}>
              Here’s Why Our Clients <br />
              <span style={styles1.italicSerif}>Love</span> Working With Us
            </h2>
          </div>

          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={4}
            slidesPerGroup={2}
            loop={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            breakpoints={{
              0: {
                slidesPerView: 1,
                slidesPerGroup: 1,
              },
              640: {
                slidesPerView: 2,
                slidesPerGroup: 2,
              },
              1024: {
                slidesPerView: 4,
                slidesPerGroup: 2,
              },
            }}
            className="pb-5"
          >
            {features.map((item, index) => (
              <SwiperSlide key={index} className="h-auto">
                {item.type === "content" ? (
                  <div
                    className="p-4 d-flex flex-column align-items-start text-start h-100 shadow-sm"
                    style={{ ...styles1.card, minHeight: "350px" }}
                  >
                    <div
                      className="mb-4 d-flex align-items-center justify-content-center"
                      style={styles1.iconBox}
                    >
                      <FontAwesomeIcon
                        icon={item.icon}
                        style={styles1.faIcon}
                      />
                    </div>
                    <h5 style={styles1.cardTitle}>{item.title}</h5>
                    <p style={styles1.cardText}>{item.description}</p>
                  </div>
                ) : (
                  <div className="h-100" style={styles1.imageContainer}>
                    <img
                      src={item.url}
                      alt="Lawn service"
                      className="w-100 h-100"
                      style={{
                        ...styles1.image,
                        objectFit: "cover",
                        borderRadius: "12px",
                      }}
                    />
                  </div>
                )}
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      <section className="gallery-section reveal-on-scroll py-5 pb-0 pt-0">
        <div className="container py-lg-5">
          <div className="text-center mb-5">
            <span className="section-badge mb-3">Gallery</span>
            <h2 className="section-title">
              From Patchy Lawns to <br />
              <span className="serif-italic">Explore Our Gallery</span>
            </h2>
          </div>
          <div className="row p-5 g-4">
            {galleryItems.map((item, index) => (
              <div key={index} className={item.gridClass}>
                <div className="gallery-card ">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="gallery-img"
                  />
                  <div className="gallery-overlay">
                    <h5 className="card-title text-white">{item.title}</h5>
                    <p className="card-desc text-white-50 small">{item.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="reveal-on-scroll"
        ref={targetRef}
        style={{ height: "400vh", backgroundColor: "#f8f9fa" }}
      >
        <div
          style={{
            position: "sticky",
            top: 0,
            height: "100vh",
            display: "flex",
            alignItems: "center",
            overflow: "hidden",
          }}
        >
          <div className="container-fluid">
            <div
              className="container-fluid px-5 pt-0 py-5"
              style={{ backgroundColor: "#f8f9fa" }}
            >
              <div className="row align-items-end gx-5">
                <div className="col-lg-7 mb-4 mb-lg-0">
                  <span
                    className="badge rounded-pill border text-dark px-3 py-2 mb-4"
                    style={{
                      backgroundColor: "transparent",
                      borderColor: "#d1d1d1",
                      fontWeight: "400",
                      fontSize: "0.9rem",
                    }}
                  >
                    Testimonials
                  </span>
                  <h4
                    style={{
                      fontSize: "clamp(2.5rem, 6vw, 4rem)",
                      fontWeight: "500",
                      lineHeight: "1.1",
                      color: "#082228",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    Stories That Prove Why <br />
                    Our{" "}
                    <span
                      style={{
                        fontFamily: "serif",
                        fontStyle: "italic",
                        fontWeight: "400",
                      }}
                    >
                      Work Matters
                    </span>
                  </h4>
                </div>
                <div className="col-lg-5 pb-2">
                  <p
                    style={{
                      fontSize: "1.10rem",
                      color: "#082228",
                      lineHeight: "1.5",
                      maxWidth: "450px",
                    }}
                  >
                    We’re a trusted part of our patients’ lives. Their stories
                    reflect our commitment to looking flawless year-round
                    compassionate care.
                  </p>
                </div>
              </div>
            </div>

            <motion.div
              style={{ x, display: "flex", gap: "2rem", paddingLeft: "3rem" }}
            >
              {cards.map((card) => (
                <div
                  key={card.id}
                  className="card-container"
                  style={{
                    minWidth: "400px",
                    height: "500px",
                    position: "relative",
                  }}
                >
                  <div
                    className="card border-0 shadow-lg h-100 text-white overflow-hidden"
                    style={{ borderRadius: "20px" }}
                  >
                    <img
                      src={card.img}
                      className="card-img h-100"
                      alt="..."
                      style={{ objectFit: "cover" }}
                    />
                    <div
                      className="card-img-overlay d-flex flex-column justify-content-end"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
                      }}
                    >
                      <h5 className="card-title mb-3">"{card.text}"</h5>
                      <p className="card-text">— {card.name}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-5 pb-0 reveal-on-scroll bg-white" id="pricing">
        <div className="container py-lg-5 pb-0">
          <div className="text-center mb-5">
            <span
              className="badge rounded-pill border px-3 py-2 mb-3"
              style={{
                color: "#082228",
                borderColor: "#e4e4e4",
                fontWeight: "400",
                fontSize: "0.85rem",
              }}
            >
              Pricing
            </span>
            <h2
              className="display-4 fw-medium mb-3"
              style={{ color: "#082228", lineHeight: "1.2" }}
            >
              Affordable Lawn <br />
              <span style={{ fontFamily: "serif", fontStyle: "italic" }}>
                Care Plans
              </span>
            </h2>
            <div className="row justify-content-center">
              <div className="col-lg-6">
                <p className="text-muted mb-0" style={{ fontSize: "1.1rem" }}>
                  Whether you need a one-time garden cleanup or regular lawn
                  care, our pricing is clear, competitive, and designed to fit
                  your needs.
                </p>
              </div>
            </div>
          </div>
          <div className="row g-4  justify-content-center pt-4">
            <div className="col-md-6 ">
              <div
                className="card h-100 border p-4 shadow-sm"
                style={{ borderRadius: "16px", borderColor: "#e4e4e4" }}
              >
                <div className="d-flex align-items-center mb-2">
                  <div
                    className="me-2"
                    style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      backgroundColor: "#033040",
                    }}
                  ></div>
                  <h4 className="h5 mb-0 fw-bold" style={{ color: "#082228" }}>
                    Starter Plan
                  </h4>
                </div>
                <p className="text-muted small mb-4">
                  Perfect for smaller gardens
                </p>

                <div className="d-flex align-items-baseline mb-4">
                  <span
                    className="h1 fw-bold mb-0"
                    style={{ color: "#082228" }}
                  >
                    $39
                  </span>
                  <span className="text-muted ms-2">/visit</span>
                </div>

                <ul className="list-unstyled flex-grow-1 mb-5">
                  {[
                    "Lawn mowing (up to 100 m²)",
                    "Weed Control",
                    "Edge trimming",
                    "Flower Bed Care",
                    "Grass clippings removal",
                  ].map((feature, idx) => (
                    <li key={idx} className="d-flex align-items-center mb-3">
                      <CheckIcon color="#033040" />
                      <span className="text-muted ms-2">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link to="/contact" style={{ textDecoration: "none" }}>
                  <button className="btn btn-outline-dark rounded-pill py-2 w-100 d-flex justify-content-between align-items-center px-4">
                    <span>Get Started</span>
                    <span>→</span>
                  </button>
                </Link>
              </div>
            </div>
            <div className="col-md-6 ">
              <div
                className="card h-100 border-0 p-4 text-white shadow-lg"
                style={{ borderRadius: "16px", backgroundColor: "#033040" }}
              >
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <div className="d-flex align-items-center">
                    <div
                      className="me-2"
                      style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "50%",
                        backgroundColor: "#a9ffca",
                      }}
                    ></div>
                    <h4 className="h5 mb-0 fw-bold">Premium Plan</h4>
                  </div>
                  <span
                    className="badge bg-white text-dark rounded-pill px-3 py-1"
                    style={{ fontSize: "0.7rem" }}
                  >
                    Most Popular
                  </span>
                </div>
                <p className="opacity-75 small mb-4">
                  Ideal for regular care & maintenance.
                </p>

                <div className="d-flex align-items-baseline mb-4">
                  <span className="h1 fw-bold mb-0 text-white">$59</span>
                  <span className="opacity-75 ms-2">/visit</span>
                </div>

                <ul className="list-unstyled flex-grow-1 mb-5">
                  {[
                    "Lawn mowing (up to 200 m²)",
                    "Weed Control",
                    "Trimming & edging",
                    "Priority Scheduling",
                    "Basic spot treatment",
                  ].map((feature, idx) => (
                    <li key={idx} className="d-flex align-items-center mb-3">
                      <CheckIcon color="#a9ffca" />
                      <span className="ms-2 opacity-90">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link to="/contact" style={{ textDecoration: "none" }}>
                  <button className="btn btn-light rounded-pill py-2 w-100 d-flex justify-content-between align-items-center px-4">
                    <span>Get Started</span>
                    <span>→</span>
                  </button>
                </Link>
              </div>
            </div>
          </div>

          <div className="container my-5 ">
            <div
              className="row align-items-center p-4 p-md-5 mx-0"
              style={{
                backgroundColor: "#a9ffca", //
                borderRadius: "24px",
                border: "1px solid #e4e4e4",
              }}
            >
              <div className="col-lg-8 mb-4 mb-lg-0">
                <h3
                  className="fw-bold mb-3"
                  style={{ color: "#082228", fontSize: "2rem" }}
                >
                  Need a Custom Plan
                </h3>
                <p
                  className="mb-0 opacity-75"
                  style={{
                    color: "#033040",
                    fontSize: "1.1rem",
                    maxWidth: "500px",
                  }}
                >
                  We’ll tailor our services to match your garden’s size, style,
                  and needs — let’s build the perfect plan for you.
                </p>
              </div>
              <div className="col-lg-4 text-lg-end">
                <a
                  href="/contact"
                  className="btn d-inline-flex align-items-center gap-3 px-4 py-2 rounded-pill shadow-sm transition-all"
                  style={{
                    backgroundColor: "#033040",
                    color: "#a9ffca",
                    border: "none",
                    fontWeight: "500",
                  }}
                >
                  Contact Us
                  <div
                    className="d-flex align-items-center justify-content-center rounded-circle"
                    style={{
                      backgroundColor: "#a9ffca",
                      width: "32px",
                      height: "32px",
                      transform: "rotate(-45deg)",
                    }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 256 256"
                      style={{ width: "18px", height: "18px", fill: "#033040" }}
                    >
                      <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z" />
                    </svg>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="py-5 pt-0 reveal-on-scroll"
        style={{ backgroundColor: "#ffffff" }}
      >
        <div className="container pt-0 p-0">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end p-4 pt-0 pb-0 mb-5">
            <div>
              <span
                className="badge rounded-pill px-3 py-2 border text-dark fw-normal mb-3"
                style={{ borderColor: "#e4e4e4", fontSize: "0.9rem" }}
              >
                Articles
              </span>
              <h2 className="display-5 fw-medium" style={{ color: "#082228" }}>
                Trending{" "}
                <span
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontStyle: "italic",
                  }}
                >
                  Articles
                </span>
              </h2>
            </div>
            <div className="mt-4 mt-md-0">
              <a
                href="/blog"
                className="btn d-inline-flex align-items-center gap-2 rounded-pill px-4 py-2 fw-bold"
                style={{
                  backgroundColor: "#033040",
                  color: "rgb(169, 255, 202)",
                }}
              >
                See All Articles <FontAwesomeIcon icon={faArrowRight} />
              </a>
            </div>
          </div>
          <div className="row p-5 pt-0 g-4">
            {articles.map((item, index) => (
              <div className="col-12 col-md-4" key={index}>
                <div className="article-card h-100 border-0">
                  <div
                    className="gallery-card position-relative overflow-hidden rounded-4 mb-4"
                    style={{ height: "280px" }}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-100 h-100 object-fit-cover gallery-img1"
                    />
                    <span
                      className="position-absolute top-0 start-0 m-3 badge bg-white text-dark py-2 px-3 rounded-2 shadow-sm fw-medium"
                      style={{ zIndex: 3 }}
                    >
                      {item.tag}
                    </span>
                    <div className="gallery-overlay1"></div>
                  </div>
                  <h5
                    className="fw-bold mb-3"
                    style={{
                      color: "#082228",
                      fontSize: "1.25rem",
                      lineHeight: "1.4",
                    }}
                  >
                    {item.title}
                  </h5>
                  <p className="opacity-75 mb-4" style={{ color: "#082228" }}>
                    {item.desc}
                  </p>
                  <a
                    href={item.link}
                    className="text-decoration-none d-flex align-items-center gap-2 fw-bold"
                    style={{ color: "#033040" }}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    Read More
                    <div
                      className="read-more-circle d-flex align-items-center justify-content-center"
                      style={{
                        width: "35px",
                        height: "35px",
                        borderRadius: "50%",
                        transition: "all 0.3s ease",
                        backgroundColor:
                          hoveredIndex === index ? "#90EE90" : "black",
                      }}
                    >
                      <FontAwesomeIcon
                        icon={faArrowRight}
                        style={{
                          transform: "rotate(-45deg)",
                          fontSize: "0.8rem",
                          transition: "all 0.3s ease",
                          color: hoveredIndex === index ? "black" : "white",
                        }}
                        className="arrow-icon"
                      />
                    </div>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={sectionStyle1} className="reveal-on-scroll">
        <div
          style={cardStyle1}
          className="shadow-lg text-center reveal-on-scroll"
        >
          {!isSubmitted ? (
            <>
              <h2 className="fw-bold mb-2">Ready to Get Started</h2>
              <p className="mb-4" style={{ color: "rgba(233, 240, 243, 0.8)" }}>
                Let our expert team handle the hard work while you enjoy a lush,
                beautiful yard.
              </p>

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <input
                      type="text"
                      name="fullName"
                      className="form-control custom-input"
                      placeholder="Full Name"
                      style={inputStyle1}
                      required
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-12 col-md-6">
                    <input
                      type="tel"
                      name="phone"
                      className="form-control custom-input"
                      placeholder="Phone number"
                      style={inputStyle1}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-12">
                    <input
                      type="email"
                      name="email"
                      className="form-control custom-input"
                      placeholder="Email address"
                      style={inputStyle1}
                      required
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-12 mt-4">
                    <button
                      type="submit"
                      className="btn w-100 d-flex align-items-center justify-content-center"
                      style={btnStyle}
                    >
                      Submit
                      <svg
                        className="ms-2"
                        width="20"
                        height="20"
                        viewBox="0 0 256 256"
                        fill="currentColor"
                      >
                        <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </form>
            </>
          ) : (
            //view//
            <>
              <div className="py-4 animate__animated animate__fadeIn">
                <div className="mb-3" style={{ color: "#A9FFCA" }}>
                  <svg
                    width="64"
                    height="64"
                    viewBox="0 0 256 256"
                    fill="currentColor"
                  >
                    <path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" />
                  </svg>
                </div>
                <h2 className="fw-bold mb-2">Thank You!</h2>
                <p style={{ color: "rgba(233, 240, 243, 0.8)" }}>
                  Your message has been received. Our expert team will reach out
                  to you shortly to discuss your beautiful yard.
                </p>
                <button
                  className="btn mt-4 text-white border-0"
                  style={{
                    background: "transparent",
                    textDecoration: "underline",
                    opacity: 0.7,
                  }}
                  onClick={() => setIsSubmitted(false)}
                >
                  Go back
                </button>
              </div>
            </>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
}
