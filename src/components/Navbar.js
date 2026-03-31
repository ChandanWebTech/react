import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const isHomePage = location.pathname === "/";

  const navStyle = {
    backgroundColor:
      scrolled || !isHomePage ? "rgba(8, 34, 40, 0.98)" : "transparent",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    padding: scrolled ? "12px 0" : "22px 0",
    borderBottom:
      scrolled || !isHomePage
        ? "1px solid rgba(255, 255, 255, 0.1)"
        : "1px solid transparent",
    zIndex: 9999,
  };

  const dropdownMenuStyle = {
    display: isHovered ? "block" : "none",
    position: "absolute",
    backgroundColor: "#fff",
    border: "none",
    borderRadius: "12px",
    padding: "10px",
    minWidth: "110px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
    marginTop: "0",
  };

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark fixed-top"
      style={navStyle}
    >
      <div className="container">
        <Link className="navbar-brand" to="/">
          <img
            src="https://framerusercontent.com/images/zgbXLuagVpLegcZtRrXuzsRlZI.png"
            alt="Logo"
            height="35"
            style={{ transition: "0.3s" }}
          />
        </Link>

        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li
              className="nav-item dropdown"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <Link
                className="nav-link fw-medium px-lg-3 dropdown-toggle"
                to="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/");
                }}
              >
                Home
              </Link>
              <ul className="dropdown-menu" style={dropdownMenuStyle}>
                <li>
                  <Link
                    className="dropdown-item py-2"
                    to="/"
                    onClick={() => setIsHovered(false)}
                  >
                    Home v1
                  </Link>
                </li>
                <li>
                  <Link
                    className="dropdown-item py-2"
                    to="/home-v2"
                    onClick={() => setIsHovered(false)}
                  >
                    Home v2
                  </Link>
                </li>
              </ul>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link fw-medium px-lg-3 ${location.pathname === "/about" ? "active" : ""}`}
                to="/about"
              >
                About Us
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link fw-medium px-lg-3 ${location.pathname === "/service" ? "active" : ""}`}
                to="/service"
              >
                Services
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-medium px-lg-3" to="/blog">
                Blogs
              </Link>
            </li>
            <li className="nav-item">
              <li className="nav-item dropdown custom-dropdown">
                <Link
                  className="nav-link dropdown-toggle fw-medium px-lg-3"
                  to="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Pages
                </Link>
                <ul className="dropdown-menu shadow-sm border-0 py-3 px-2">
                  <li>
                    <Link
                      className="dropdown-item rounded-2 py-2"
                      to="/Pricing"
                    >
                      Pricing
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item rounded-2 py-2"
                      to="/service"
                    >
                      Service
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item rounded-2 py-2"
                      to="/service-details"
                    >
                      Service Details
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item rounded-2 py-2"
                      to="/projects"
                    >
                      Projects
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item rounded-2 py-2"
                      to="/projects details"
                    >
                      Projects details
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item rounded-2 py-2"
                      to="/contact"
                    >
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item rounded-2 py-2"
                      to="/Privacy"
                    >
                      Privacy
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item rounded-2 py-2" to="/404">
                      404
                    </Link>
                  </li>
                </ul>
              </li>
            </li>
            <li className="nav-item ms-lg-3 mt-3 mt-lg-0">
              <Link
                className="btn rounded-pill px-4 py-2"
                style={{
                  backgroundColor: "#a9ffca",
                  color: "#033040",
                  fontWeight: "700",
                  border: "none",
                  fontSize: "14px",
                  transition: "0.3s",
                }}
                to="/contact"
              >
                Get Started →
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
