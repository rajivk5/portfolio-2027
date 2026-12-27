import React, { useEffect, useRef } from "react";
import { Button, Box } from "@mui/material";
import { gsap } from "gsap";
import { motion } from "framer-motion";
import { FiDownload } from "react-icons/fi";
import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiJavascript,
  SiTailwindcss,
} from "react-icons/si";
import "./Hero.css";

const Hero = () => {
  const heroRef = useRef(null);
  const buttonRef = useRef(null);

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timeline = gsap.timeline();

    timeline
      .fromTo(
        heroRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power2.out" },
      )
      .fromTo(
        buttonRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1, ease: "back.out(1.7)" },
        "-=0.6",
      );
  }, [prefersReducedMotion]);

  return (
    <Box id="hero" className="hero-section">
      {/* Left Side Content */}
      <Box className="hero-content">
        {/* Hero Heading */}
        <div ref={heroRef} className="hero-copy">
          <h1 className="hero-title">
            Hi, I'm{" "}
            <span className="hero-name">
              Rajiv Kumar
            </span>
          </h1>

          <p className="hero-role">MERN Stack Developer · 4 Years Experience</p>
          <p className="hero-meta">
            Associate Developer at Ratna Sagar Pvt Ltd · New Delhi
          </p>

          <p className="hero-description">
            I build production web apps end to end: React interfaces,
            REST APIs with Node.js and Express.js, and MongoDB data layers.
          </p>

          <ul className="skill-chips" aria-label="Core skills">
            {[
              { name: "React.js", Icon: SiReact, color: "#61DAFB" },
              { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
              { name: "Express.js", Icon: SiExpress, color: "#FFFFFF" },
              { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
              { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
              { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
            ].map(({ name, Icon, color }) => (
              <li key={name}>
                <Icon aria-hidden="true" focusable="false" style={{ color }} />
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Call-to-Action Buttons */}
        <div ref={buttonRef} className="hero-cta-wrap">
          <Box className="hero-cta">
            <Button
              variant="contained"
              className="hero-btn"
              href="https://drive.google.com/file/d/14Br0y3Hr5jyLf7J5G9W7HDnu5Zkcqzzr/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download Rajiv Kumar's resume (opens in a new tab)"
            >
              <FiDownload aria-hidden="true" style={{ marginRight: 9, fontSize: "1.15rem" }} /> Download Resume
            </Button>
            <Button
              variant="outlined"
              className="hero-btn"
              href="#projects"
              aria-label="View Rajiv Kumar's projects"
            >
              View Projects
            </Button>
          </Box>
        </div>
      </Box>

      <Box className="hero-portrait-wrap">
        <img
          id="dpImg"
          src="/Assets/icons/dp.webp"
          alt="Rajiv Kumar"
          loading="eager"
        />
      </Box>

      {/* Scroll Indicator */}
      <Box
        className="scroll-indicator"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="scroll-indicator-track"
        >
          <motion.div
            className="scroll-indicator-dot"
            animate={{ y: [0, 25, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </Box>
    </Box>
  );
};

export default Hero;
