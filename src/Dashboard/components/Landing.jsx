import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Steeltable from '../Steeltable';
import "../../assets/style/Landing.css";
import LiveSearch from './LiveSearch';
import Home from './Pages/Home';
import BrandSlider from './BrandSlider';
import AuthPage from './Signup';
import MainFooter from './MainFooter';
import { motion } from "framer-motion";

const Landing = () => {
  const navigate = useNavigate();

  const [data, setData] = useState([]);
  const [query, setQuery] = useState("");
  const [showLogin, setShowLogin] = useState(false);

  const handleGetStarted = () => {
    navigate('/home');
  };

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      navigate(`/?q=${query}`);
    }
  };


  const slides = [
    "/assets/images/construction/Landing1.jpeg",
    "/assets/images/construction/Landing2.jpeg",
    "/assets/images/construction/Landing3.jpeg",
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);

    return () => clearInterval(interval);
  }, [slides.length]);

  
  const TypewriterEffect = ({ text, speed, deleteSpeed, loop }) => {
    const [displayedText, setDisplayedText] = useState('');
    const [index, setIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
      const interval = setInterval(() => {
        if (isDeleting) {
          setDisplayedText((prev) => prev.slice(0, -1));
          setIndex((prev) => prev - 1);
        } else {
          if (index < text.length) {
            setDisplayedText((prev) => prev + text[index]);
            setIndex((prev) => prev + 1);
          }
        }

        if (index === text.length) setIsDeleting(true);

        if (index === 0 && isDeleting) {
          setIsDeleting(false);
          if (loop) {
            setDisplayedText('');
          }
        }
      }, isDeleting ? deleteSpeed : speed);

      return () => clearInterval(interval);
    }, [index, isDeleting, text, speed, deleteSpeed, loop]);

    return <span className="typewriter-text">{displayedText}</span>;
  };

  return (
    <div className="landing-page">

      <section className="hero rounded-2xl mt-2.5">

        
        <div className="hero-slider">
          {slides.map((img, index) => (
            <img
              key={index}
              src={img}
              alt="slide"
              className={`hero-slide ${index === currentSlide ? "active" : ""}`}
            />
          ))}
        </div>

        <div className="overlay"></div>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}>


          <h1 className="hero-title">
            <TypewriterEffect
              text="Build Stronger with Premium Materials"
              speed={100}
              deleteSpeed={70}
              loop={true}
            />
          </h1>

          <p className="hero-subtitle">
            Discover high-quality construction materials for all your projects —
            durable, reliable, and affordable.
          </p>

          <div className="hero-buttons">
            <button className="cta-button primary bg-yellow-400 hover:bg-yellow-500" onClick={() => setShowLogin(true)}>
              Get Started
            </button>

            <button className="cta-button secondary" onClick={() => navigate("/steeltable")}>
              Explore Products
            </button>
          </div>
        </motion.div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center pt-2">
            <div className="w-0 h-2 border-2 border-white rounded-full animate-scroll-dot"></div>
          </div>
        </div>

      </section>

    <section className="features" >
      <Steeltable />
    </section>

     <BrandSlider/>


    <MainFooter/>

      <AuthPage
        show={showLogin}
        onClose={() => setShowLogin(false)}
      />

    </div>
  );
};

export default Landing;