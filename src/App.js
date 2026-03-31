import { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./home/Hero";
import HomeV2 from "./home/HomeV2";
import About from "./pages/About";
import Blog from "./pages/Blog";
import Service from "./pages/Service";
import Pages from "./pages/Pages";
import Contact from "./pages/Contect";
import Pricing from "./pages/Pricing";
import Project from "./pages/Project";
import Privacy from "./pages/Privacy";
import Get from "./pages/Get"
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    const observerOptions = {
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active-scroll");
        }
      });
    }, observerOptions);
    const timeoutId = setTimeout(() => {
      const elements = document.querySelectorAll(".reveal-on-scroll");
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          el.classList.add("active-scroll");
        }
        observer.observe(el);
      });
    }, 200);

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}

function App() {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(true);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Hero zoomed={zoomed} />} />
          <Route path="/home-v2" element={<HomeV2 />} />
          <Route path="/about" element={<About />} />
          <Route path="/Blog" element={<Blog />} />
          <Route path="/Service" element={<Service />} />
          <Route path="/Pages" element={<Pages />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/Pricing" element={<Pricing />} />
          <Route path="/Project" element={<Project />} />
          <Route path="/Privacy" element={<Privacy />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
