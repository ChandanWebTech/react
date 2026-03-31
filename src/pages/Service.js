// import React from "react";
// import Footer2 from "../components/Footer2";
// import "bootstrap/dist/css/bootstrap.min.css";
// import Get from "../pages/Get";
// import React, { useEffect, useState } from "react";
// import api from "../api/api";
// const Service = () => {
//   const styles = {
//     pageWrapper: {
//       // paddingTop: "50px",
//       backgroundColor: "#f8f9fa",
//       fontFamily: "'Geist', sans-serif",
//     },
//     heroSection: {
//       position: "relative",
//       // margin: "0 20px",
//       height: "100vh",
//       // minHeight: "500px",
//       // borderRadius: "32px",
//       // overflow: "hidden",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       background: "#000",
//     },
//     heroImage: {
//       position: "absolute",
//       width: "100%",
//       height: "100%",
//       objectFit: "cover",
//       opacity: 0.8,
//       zIndex: 1,
//     },
//     heroContent: {
//       position: "relative",
//       zIndex: 2,
//       color: "#ffffff",
//       textAlign: "center",
//       padding: "20px",
//     },
//     tag: {
//       display: "inline-block",
//       padding: "6px 20px",
//       background: "rgba(255, 255, 255, 0.1)",
//       backdropFilter: "blur(10px)",
//       border: "1px solid rgba(255, 255, 255, 0.2)",
//       borderRadius: "100px",
//       fontSize: "14px",
//       marginBottom: "24px",
//       textTransform: "uppercase",
//       letterSpacing: "1px",
//     },
//     title: {
//       fontSize: "calc(1.5rem + 3vw)",
//       fontWeight: "500",
//       lineHeight: "1.1",
//       marginBottom: "20px",
//     },
//     italicText: {
//       fontFamily: "'Playfair Display', serif",
//       fontStyle: "italic",
//     },
//     ctaBtn: {
//       backgroundColor: "#033040",
//       color: "#a9ffca",
//       padding: "12px 30px",
//       borderRadius: "100px",
//       textDecoration: "none",
//       display: "inline-flex",
//       alignItems: "center",
//       gap: "12px",
//       fontWeight: "500",
//       transition: "0.3s",
//       border: "none",
//     },
//     arrow: {
//       backgroundColor: "#a9ffca",
//       width: "28px",
//       height: "28px",
//       borderRadius: "50%",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       transform: "rotate(-45deg)",
//     },
//   };
//   const servicesData = [
//     {
//       title: "Lawn Health Inspection",
//       description:
//         "Stay ahead of problems with routine checks for soil, pests, and turf condition — keeping your lawn resilient all year.",
//       image:
//         "https://framerusercontent.com/images/b2sTX8wKcHCOCRPVmF2fLOdPs.png",
//       link: "/services/lawn-health-inspection",
//     },
//     {
//       title: "Debris/Blow Cleanup",
//       description:
//         "Enjoy a spotless lawn and outdoor space with complete post-service cleanup, leaving your garden tidy and presentable.",
//       image:
//         "https://framerusercontent.com/images/XoPQXwdukJFqkjAc4JHFIK4POEc.png",
//       link: "/services/debris-blow-cleanup",
//     },
//     {
//       title: "Grass Adjustment",
//       description:
//         "Protect root health and maintain vibrancy with expert mowing height adjustments matched to each season’s conditions.",
//       image:
//         "https://framerusercontent.com/images/2hTBTEGWfE6Ng4HLNZBCUH08xw.png",
//       link: "/services/grass-height-adjustment",
//     },
//     {
//       title: "Edge Trimming & Lawn Definition",
//       description:
//         "Achieve crisp, sharp lawn borders that enhance curb appeal and prevent grass from spreading into beds and pathways.",
//       image:
//         "https://framerusercontent.com/images/2xeqSu0krqbN2dnk603vd3ItFWM.png",
//       link: "/services/edge-trimming-lawn-definition",
//     },
//     {
//       title: "Lawn Mowing & Maintenance",
//       description:
//         "Keep your lawn neat, green, and thriving with professional mowing, trimming, and seasonal care tailored to your space.",
//       image:
//         "https://framerusercontent.com/images/NMlGLnaLrZZZOwWXhq50HxN3t8.png",
//       link: "/services/lawn-mowing-maintenance",
//     },
//     {
//       title: "Seasonal Fertilisation",
//       description:
//         "Boost soil health and strengthen grass with year-round fertilisation plans designed for lasting growth and resilience.",
//       image:
//         "https://framerusercontent.com/images/3rTi0pHbZ0agOmIeXM2r0Jv0FD0.png",
//       link: "/services/seasonal-fertilisation-lawn-nutrition",
//     },
//   ];

//   const ServiceCard = ({ title, description, image, link }) => (
//     <div className="col-12 col-md-6 col-lg-4 mb-4">
//       <div
//         className="card h-100 border-0 shadow-sm overflow-hidden"
//         style={{ borderRadius: "12px" }}
//       >
//         <div style={{ height: "240px", overflow: "hidden" }}>
//           <img
//             src={image}
//             className="card-img-top h-100 w-100"
//             alt={title}
//             style={{ objectFit: "cover" }}
//           />
//         </div>
//         <div className="card-body d-flex flex-column">
//           <h5 className="card-title fw-bold" style={{ color: "#082228" }}>
//             {title}
//           </h5>
//           <p
//             className="card-text text-muted flex-grow-1"
//             style={{ fontSize: "0.95rem" }}
//           >
//             {description}
//           </p>
//           <a
//             href={link}
//             className="btn btn-outline-dark rounded-pill mt-3 d-flex align-items-center justify-content-between px-4 py-2"
//             style={{ borderColor: "#033040", color: "#033040" }}
//           >
//             View Details
//             <span
//               className="ms-2 bg-dark rounded-circle d-flex align-items-center justify-content-center"
//               style={{ width: "24px", height: "24px" }}
//             >
//               <svg width="12" height="12" viewBox="0 0 256 256" fill="#A9FFCA">
//                 <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"></path>
//               </svg>
//             </span>
//           </a>
//         </div>
//       </div>
//     </div>
//   );
//   return (
//     <div style={styles.pageWrapper}>
//       <section style={styles.heroSection}>
//         <img
//           src="https://framerusercontent.com/images/NiW3TSTOy2myRSOhoNX2nEX8g.png"
//           alt="Lawn"
//           style={styles.heroImage}
//         />

//         <div style={styles.heroContent} className="container reveal-on-scroll">
//           <div style={styles.tag}>Services</div>

//           <h1 style={styles.title}>
//             Bringing Life to Lawns & Gardens, <br />
//             <span style={styles.italicText}>One Yard at a Time</span>
//           </h1>

//           <p
//             className="lead mb-4 opacity-75 mx-auto"
//             style={{ maxWidth: "600px" }}
//           >
//             From routine lawn mowing to full garden makeovers, we offer a range
//             of professional services.
//           </p>

//           <a href="/contact" style={styles.ctaBtn} className="btn-hover-effect">
//             Contact Us
//             <div style={styles.arrow}>
//               <svg width="16" height="16" viewBox="0 0 256 256" fill="#033040">
//                 <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"></path>
//               </svg>
//             </div>
//           </a>
//         </div>
//       </section>

//       <section
//         className="py-5 reveal-on-scroll"
//         id="services"
//         style={{ backgroundColor: "#FFFFFF" }}
//       >
//         <div className="container">
//           <div className="row align-items-center">
//             <div className="col-lg-6 mb-4 mb-lg-0">
//               <div
//                 className="position-relative"
//                 style={{ borderRadius: "24px", overflow: "hidden" }}
//               >
//                 <img
//                   src="https://framerusercontent.com/images/b2sTX8wKcHCOCRPVmF2fLOdPs.png"
//                   alt="Lawn Health Inspection"
//                   className="img-fluid w-100"
//                   style={{ objectFit: "cover", minHeight: "400px" }}
//                 />
//               </div>
//             </div>
//             <div className="col-lg-5 offset-lg-1">
//               <span
//                 className="badge rounded-pill mb-3 px-3 py-2"
//                 style={{
//                   border: "1px solid #E4E4E4",
//                   color: "#082228",
//                   fontWeight: "500",
//                 }}
//               >
//                 [Service Detail]
//               </span>

//               <h2
//                 className="display-4 fw-bold mb-4"
//                 style={{ color: "#082228" }}
//               >
//                 Lawn Health{" "}
//                 <span style={{ fontFamily: "serif", fontStyle: "italic" }}>
//                   Inspection
//                 </span>
//               </h2>

//               <p className="lead text-muted mb-4" style={{ lineHeight: "1.6" }}>
//                 Stay ahead of problems with routine checks for soil, pests, and
//                 turf condition. Our expert analysis ensures your lawn remains
//                 resilient and vibrant through every season.
//               </p>

//               <ul className="list-unstyled mb-5">
//                 {[
//                   "Soil Nutrient Testing",
//                   "Pest & Disease Identification",
//                   "Hydration Analysis",
//                 ].map((item, i) => (
//                   <li key={i} className="d-flex align-items-center mb-2">
//                     <div
//                       className="me-2 d-flex align-items-center justify-content-center rounded-circle"
//                       style={{
//                         width: "20px",
//                         height: "20px",
//                         backgroundColor: "#A9FFCA",
//                       }}
//                     >
//                       <svg
//                         width="12"
//                         height="12"
//                         viewBox="0 0 256 256"
//                         fill="#033040"
//                       >
//                         <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"></path>
//                       </svg>
//                     </div>
//                     <span style={{ color: "#033040", fontWeight: "500" }}>
//                       {item}
//                     </span>
//                   </li>
//                 ))}
//               </ul>

//               <button
//                 className="btn btn-dark btn-lg rounded-pill px-5 py-3 shadow-sm"
//                 style={{ backgroundColor: "#033040", border: "none" }}
//               >
//                 Book an Inspection
//               </button>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section
//         className="py-5 reveal-on-scroll"
//         style={{ backgroundColor: "#f8f9fa" }}
//       >
//         <div className="container">
//           <div className="mb-5">
//             <span
//               className="badge rounded-pill px-3 py-2 mb-3"
//               style={{
//                 border: "1px solid #e4e4e4",
//                 color: "#082228",
//                 fontWeight: "normal",
//               }}
//             >
//               [Our Services]
//             </span>
//             <h2 className="display-5 fw-normal" style={{ color: "#082228" }}>
//               Browse All Our <i style={{ fontFamily: "serif" }}>Services</i>
//             </h2>
//           </div>
//           <div className="row">
//             {servicesData.map((service, index) => (
//               <ServiceCard key={index} {...service} />
//             ))}
//           </div>
//         </div>
//       </section>
//       <Get />
//       <Footer2 />
//     </div>
//   );
// };

// export default Service;

import React, { useEffect, useState } from "react";
import Footer2 from "../components/Footer2";
import Get from "../pages/Get";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const Service = () => {
  const [servicesData, setServicesData] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/services")
      .then((res) => {
        setServicesData(res.data.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const styles = {
    pageWrapper: {
      backgroundColor: "#f8f9fa",
      fontFamily: "'Geist', sans-serif",
    },

    heroSection: {
      position: "relative",
      height: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#000",
    },

    heroImage: {
      position: "absolute",
      width: "100%",
      height: "100%",
      objectFit: "cover",
      opacity: 0.8,
      zIndex: 1,
    },

    heroContent: {
      position: "relative",
      zIndex: 2,
      color: "#ffffff",
      textAlign: "center",
      padding: "20px",
    },

    tag: {
      display: "inline-block",
      padding: "6px 20px",
      background: "rgba(255,255,255,0.1)",
      backdropFilter: "blur(10px)",
      borderRadius: "100px",
      fontSize: "14px",
      marginBottom: "24px",
    },

    title: {
      fontSize: "calc(1.5rem + 3vw)",
      fontWeight: "500",
      lineHeight: "1.1",
      marginBottom: "20px",
    },
  };

  const ServiceCard = ({ title, description, image, link }) => (
    <div className="col-12 col-md-6 col-lg-4 mb-4">
      <div className="card h-100 border-0 shadow-sm overflow-hidden">
        <div style={{ height: "240px", overflow: "hidden" }}>
          <img
            src={`http://127.0.0.1:8000/storage/${image}`}
            className="card-img-top h-100 w-100"
            alt={title}
            style={{ objectFit: "cover" }}
          />
        </div>

        <div className="card-body d-flex flex-column">
          <h5 className="card-title fw-bold" style={{ color: "#082228" }}>
            {title}
          </h5>

          <p className="card-text text-muted flex-grow-1">{description}</p>

          <a href={link} className="btn btn-outline-dark rounded-pill mt-3">
            View Details
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <div style={styles.pageWrapper}>
      {/* HERO SECTION */}

      <section style={styles.heroSection}>
        <img
          src="https://framerusercontent.com/images/NiW3TSTOy2myRSOhoNX2nEX8g.png"
          alt="Lawn"
          style={styles.heroImage}
        />

        <div style={styles.heroContent} className="container">
          <div style={styles.tag}>Services</div>

          <h1 style={styles.title}>Bringing Life to Lawns & Gardens</h1>

          <p className="lead">
            From routine lawn mowing to full garden makeovers.
          </p>
        </div>
      </section>

      {/* SERVICES LIST */}

      <section className="py-5" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="container">
          <div className="mb-5">
            <h2 className="display-5">Browse All Our Services</h2>
          </div>

          <div className="row">
            {servicesData.map((service) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.description}
                image={service.image}
                link={service.link}
              />
            ))}
          </div>
        </div>
      </section>

      <Get />

      <Footer2 />
    </div>
  );
};

export default Service;
