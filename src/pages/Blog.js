// import React, { useState,  } from "react";
// import Footer2 from "../components/Footer2";
// import Get from "../pages/Get";
// export default function Blog() {
//   const [hoveredIndex, setHoveredIndex] = useState(null);
//   const primaryColor = "#082228";
//   const accentGreen = "#a9ffca";

//   const blogPosts = [
//     {
//       title: "How to Grow a Thriving Vegetable Garden Fast",
//       category: "Hedge Trimming",
//       date: "Aug 29, 2025",
//       image:
//         "https://framerusercontent.com/images/aZngdt7QFVbSYweDrMh0WuNAcU.png",
//       link: "#",
//     },
//     {
//       title: "Top Gardening Secrets Every Beginner Should Know",
//       category: "Lawn Mowing",
//       date: "Aug 29, 2025",
//       image:
//         "https://framerusercontent.com/images/eHeRh7DoM4wamQzxtIk9wgc8.png",
//       link: "#",
//     },
//     {
//       title: "Transform Your Backyard into a Green Paradise",
//       category: "Leaf Removal",
//       date: "Aug 29, 2025",
//       image:
//         "https://framerusercontent.com/images/wPo3lbEfzfGDJ2lhgUnSwK4E.png",
//       link: "#",
//     },
    
//   ];
//   const secondaryColor = "#033040";
//   return (
//     <div style={{ paddingTop: "80px" }}>
      
//       <section
//         className="py-5"
//         style={{ backgroundColor: "#fff", color: primaryColor }}
//       >
//         <div className="container">
//           <div className="mb-5">
//             <span
//               className="badge rounded-pill px-3 py-2 mb-3"
//               style={{
//                 border: "1px solid #e4e4e4",
//                 color: primaryColor,
//                 fontWeight: "normal",
//               }}
//             >
//               [Blogs]
//             </span>
//             <h1
//               className="display-3 fw-semibold mb-4"
//               style={{ letterSpacing: "-0.02em" }}
//             >
//               Lawn Care Guides & <br />
//               <span style={{ fontFamily: "serif", fontStyle: "italic" }}>
//                 Seasonal Advice
//               </span>
//             </h1>
//           </div>
//           <div
//             className="card border-0 shadow-sm"
//             style={{
//               borderRadius: "24px",
//               overflow: "hidden",
//               backgroundColor: "#f8f9fa",
//             }}
//           >
//             <div className="row g-0 align-items-center">
//               <div className="col-md-5">
//                 <img
//                   src="https://framerusercontent.com/images/zyp9pTLEYH5Asw1bNwCB20NdU.png"
//                   alt="Articles"
//                   className="img-fluid h-100"
//                   style={{ objectFit: "cover", minHeight: "350px" }}
//                 />
//               </div>

//               <div className="col-md-7 p-4 p-lg-5">
//                 <div className="d-flex align-items-center mb-4">
//                   <img
//                     src="https://framerusercontent.com/images/MwRLwTFuNWJnfwQQgb2xALdpA.png"
//                     alt="James Carter"
//                     className="rounded-circle me-2"
//                     style={{
//                       width: "32px",
//                       height: "32px",
//                       objectFit: "cover",
//                     }}
//                   />
//                   <span className="small fw-bold me-3">James Carter</span>
//                   <span className="small text-muted">
//                     <i className="bi bi-calendar-event me-1"></i> August 29,
//                     2025
//                   </span>
//                 </div>

//                 <h4 className="fw-bold mb-3" style={{ lineHeight: "1.4" }}>
//                   Creating a beautiful garden isn’t just about plants — it’s
//                   about design, balance, and sustainability.
//                 </h4>

//                 <p className="text-muted mb-4">
//                   Avoiding common lawn care mistakes is key to a healthy, lush
//                   yard. From overwatering and improper mowing to neglecting
//                   fertilization, this guide highlights the top seven errors
//                   homeowners make.
//                 </p>

//                 <a
//                   href="/blog/mowing-schedule"
//                   className="btn d-inline-flex align-items-center px-4 py-2"
//                   style={{
//                     backgroundColor: "rgba(8, 34, 40, 0.05)",
//                     borderRadius: "1000px",
//                     color: primaryColor,
//                     fontWeight: "600",
//                     textDecoration: "none",
//                   }}
//                 >
//                   Read More
//                   <div
//                     className="ms-3 d-flex align-items-center justify-content-center"
//                     style={{
//                       backgroundColor: primaryColor,
//                       width: "32px",
//                       height: "32px",
//                       borderRadius: "50%",
//                       transform: "rotate(-45deg)",
//                     }}
//                   >
//                     <svg
//                       width="16"
//                       height="16"
//                       viewBox="0 0 256 256"
//                       fill={accentGreen}
//                     >
//                       <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"></path>
//                     </svg>
//                   </div>
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="py-5" style={{ backgroundColor: "#fcfcfc" }}>
//         <div className="container">
//           <div className="mb-5">
//             <h2
//               className="display-5"
//               style={{ color: primaryColor, letterSpacing: "-0.01em" }}
//             >
//               <span style={{ fontWeight: 500 }}>You Also </span>
//               <span
//                 style={{
//                   fontFamily: "serif",
//                   fontStyle: "italic",
//                   fontWeight: 500,
//                 }}
//               >
//                 Might Like
//               </span>
//             </h2>
//           </div>

//           <div className="row g-4">
//             {blogPosts.map((post, index) => {
//               const isHovered = hoveredIndex === index;

//               return (
//                 <div className="col-lg-4 col-md-6" key={index}>
//                   <a
//                     href={post.link}
//                     className="text-decoration-none d-block h-100"
//                     onMouseEnter={() => setHoveredIndex(index)}
//                     onMouseLeave={() => setHoveredIndex(null)}
//                   >
//                     <div
//                       className="card h-100 border-0 p-3"
//                       style={{
//                         borderRadius: "12px",
//                         backgroundColor: "#fff",
//                         transition:
//                           "transform 0.4s cubic-bezier(0.165, 0.84, 0.44, 1), box-shadow 0.4s ease",
//                         transform: isHovered
//                           ? "translateY(-8px)"
//                           : "translateY(0)",
//                         boxShadow: isHovered
//                           ? "0 20px 40px rgba(0,0,0,0.08)"
//                           : "0 4px 12px rgba(0,0,0,0.03)",
//                       }}
//                     >
//                       {/* Card Content */}
//                       <div className="card-body p-0 mb-3">
//                         <h5
//                           className="card-title fw-bold mb-3"
//                           style={{ color: primaryColor, fontSize: "1.25rem" }}
//                         >
//                           {post.title}
//                         </h5>
//                         <div
//                           className="d-flex justify-content-between align-items-center small"
//                           style={{ color: secondaryColor }}
//                         >
//                           <span className="fw-medium">{post.category}</span>
//                           <span>{post.date}</span>
//                         </div>
//                       </div>

//                       <div
//                         className="mb-3"
//                         style={{
//                           borderRadius: "8px",
//                           overflow: "hidden",
//                           height: "200px",
//                         }}
//                       >
//                         <img
//                           src={post.image}
//                           alt={post.title}
//                           className="w-100 h-100"
//                           style={{
//                             objectFit: "cover",
//                             transition:
//                               "transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1)",
//                             transform: isHovered ? "scale(1.1)" : "scale(1)",
//                           }}
//                         />
//                       </div>

//                       {/* Button with color change animation */}
//                       <div className="d-flex align-items-center mt-auto">
//                         <span
//                           className="small fw-bold me-2"
//                           style={{ color: secondaryColor }}
//                         >
//                           Read More
//                         </span>
//                         <div
//                           className="rounded-circle d-flex align-items-center justify-content-center"
//                           style={{
//                             width: "28px",
//                             height: "28px",
//                             border: "1px solid #e4e4e4",
//                             backgroundColor: isHovered
//                               ? primaryColor
//                               : "transparent",
//                             color: isHovered ? accentGreen : secondaryColor,
//                             transition: "all 0.3s ease",
//                           }}
//                         >
//                           <svg
//                             width="14"
//                             height="14"
//                             viewBox="0 0 256 256"
//                             fill="currentColor"
//                             style={{
//                               transform: isHovered
//                                 ? "rotate(-45deg)"
//                                 : "rotate(0deg)",
//                               transition: "transform 0.3s ease",
//                             }}
//                           >
//                             <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"></path>
//                           </svg>
//                         </div>
//                       </div>
//                     </div>
//                   </a>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>
//       <Get />
//       <Footer2 />
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import axios from "axios";
import Footer2 from "../components/Footer2";
import Get from "../pages/Get";

export default function Blog() {

  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [blogPosts, setBlogPosts] = useState([]);

  const primaryColor = "#082228";
  const accentGreen = "#a9ffca";
  const secondaryColor = "#033040";

  useEffect(() => {

    axios
      .get("http://127.0.0.1:8000/api/blogs")
      .then((res) => {
        setBlogPosts(res.data.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);

  return (
    <div style={{ paddingTop: "80px" }}>

      {/* HERO SECTION */}

      <section
        className="py-5"
        style={{ backgroundColor: "#fff", color: primaryColor }}
      >
        <div className="container">

          <div className="mb-5">

            <span
              className="badge rounded-pill px-3 py-2 mb-3"
              style={{
                border: "1px solid #e4e4e4",
                color: primaryColor,
                fontWeight: "normal",
              }}
            >
              [Blogs]
            </span>

            <h1
              className="display-3 fw-semibold mb-4"
              style={{ letterSpacing: "-0.02em" }}
            >
              Lawn Care Guides & <br />
              <span style={{ fontFamily: "serif", fontStyle: "italic" }}>
                Seasonal Advice
              </span>
            </h1>

          </div>

        </div>
      </section>

      {/* BLOG LIST */}

      <section className="py-5" style={{ backgroundColor: "#fcfcfc" }}>

        <div className="container">

          <div className="mb-5">

            <h2
              className="display-5"
              style={{ color: primaryColor, letterSpacing: "-0.01em" }}
            >
              <span style={{ fontWeight: 500 }}>Latest </span>

              <span
                style={{
                  fontFamily: "serif",
                  fontStyle: "italic",
                  fontWeight: 500,
                }}
              >
                Blogs
              </span>

            </h2>

          </div>

          <div className="row g-4">

            {blogPosts.map((post, index) => {

              const isHovered = hoveredIndex === index;

              return (

                <div className="col-lg-4 col-md-6" key={post.id}>

                  <a
                    href={`/blog/${post.id}`}
                    className="text-decoration-none d-block h-100"
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >

                    <div
                      className="card h-100 border-0 p-3"
                      style={{
                        borderRadius: "12px",
                        backgroundColor: "#fff",
                        transition:
                          "transform 0.4s cubic-bezier(0.165, 0.84, 0.44, 1), box-shadow 0.4s ease",
                        transform: isHovered
                          ? "translateY(-8px)"
                          : "translateY(0)",
                        boxShadow: isHovered
                          ? "0 20px 40px rgba(0,0,0,0.08)"
                          : "0 4px 12px rgba(0,0,0,0.03)",
                      }}
                    >

                      {/* BLOG TITLE */}

                      <div className="card-body p-0 mb-3">

                        <h5
                          className="card-title fw-bold mb-3"
                          style={{ color: primaryColor, fontSize: "1.25rem" }}
                        >
                          {post.title}
                        </h5>

                        <div
                          className="d-flex justify-content-between align-items-center small"
                          style={{ color: secondaryColor }}
                        >

                          <span className="fw-medium">
                            {post.category}
                          </span>

                          <span>
                            {new Date(post.date).toDateString()}
                          </span>

                        </div>

                      </div>

                      {/* BLOG IMAGE */}

                      <div
                        className="mb-3"
                        style={{
                          borderRadius: "8px",
                          overflow: "hidden",
                          height: "200px",
                        }}
                      >

                        <img
                          src={`http://127.0.0.1:8000/storage/${post.image}`}
                          alt={post.title}
                          className="w-100 h-100"
                          style={{
                            objectFit: "cover",
                            transition:
                              "transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1)",
                            transform: isHovered ? "scale(1.1)" : "scale(1)",
                          }}
                        />

                      </div>

                      {/* READ MORE BUTTON */}

                      <div className="d-flex align-items-center mt-auto">

                        <span
                          className="small fw-bold me-2"
                          style={{ color: secondaryColor }}
                        >
                          Read More
                        </span>

                        <div
                          className="rounded-circle d-flex align-items-center justify-content-center"
                          style={{
                            width: "28px",
                            height: "28px",
                            border: "1px solid #e4e4e4",
                            backgroundColor: isHovered
                              ? primaryColor
                              : "transparent",
                            color: isHovered ? accentGreen : secondaryColor,
                            transition: "all 0.3s ease",
                          }}
                        >

                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 256 256"
                            fill="currentColor"
                            style={{
                              transform: isHovered
                                ? "rotate(-45deg)"
                                : "rotate(0deg)",
                              transition: "transform 0.3s ease",
                            }}
                          >
                            <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"></path>
                          </svg>

                        </div>

                      </div>

                    </div>

                  </a>

                </div>

              );

            })}

          </div>

        </div>

      </section>

      <Get />

      <Footer2 />

    </div>
  );

}
