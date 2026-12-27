import React from 'react';
import { Box, Typography, Divider } from '@mui/material';
import { motion } from 'framer-motion';
import './About.css';

import {
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiHtml5,
  SiCss3,
  SiGit,
  SiRedux,
  SiExpress,
  SiTailwindcss,
  SiGithub,
  SiPostman,
  SiJest,
  SiNpm,
} from 'react-icons/si';

/* Recruiter order: Skills/Tech first, then Experience/About.
   Same black glass design, icons for skills, no emojis. */

const SectionTitle = ({ children }) => (
  <Typography
    className="section-title"
    variant="h3"
    component={motion.h2}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
  >
    {children}
  </Typography>
);

const techStack = [
  { name: 'JavaScript (ES6+)', icon: <SiJavascript size={40} />, color: '#F7DF1E' },
  { name: 'React.js', icon: <SiReact size={40} />, color: '#61DAFB' },
  { name: 'Node.js', icon: <SiNodedotjs size={40} />, color: '#339933' },
  { name: 'Express.js', icon: <SiExpress size={40} />, color: '#FFFFFF' },
  { name: 'MongoDB', icon: <SiMongodb size={40} />, color: '#47A248' },
  { name: 'HTML5', icon: <SiHtml5 size={40} />, color: '#E34F26' },
  { name: 'CSS3', icon: <SiCss3 size={40} />, color: '#1572B6' },
  { name: 'Redux Toolkit', icon: <SiRedux size={40} />, color: '#764ABC' },
  { name: 'Tailwind CSS', icon: <SiTailwindcss size={40} />, color: '#06B6D4' },
  { name: 'Git', icon: <SiGit size={40} />, color: '#F05032' },
  { name: 'GitHub', icon: <SiGithub size={40} />, color: '#FFFFFF' },
  { name: 'Postman', icon: <SiPostman size={40} />, color: '#FF6C37' },
  { name: 'Jest', icon: <SiJest size={40} />, color: '#C21325' },
  { name: 'npm', icon: <SiNpm size={40} />, color: '#CB3837' },
];

export const Skills = () => (
  <Box id="skills" className="content-section skills-section">
    <SectionTitle>Skills &amp; Technologies</SectionTitle>
    <Box className="skills-grid">
      {techStack.map((tech, index) => (
        <Box key={tech.name} className="skill-cell">
          <Box
            component={motion.div}
            className="skill-tile"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <Box aria-hidden="true" className="skill-icon" style={{ color: tech.color }}>
              {tech.icon}
            </Box>
            <Typography variant="body1" className="skill-name">
              {tech.name}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  </Box>
);

const experience = [
  {
    title: 'Frontend Development',
    description:
      'Responsive React interfaces built from reusable components, with clean state management and attention to performance.',
  },
  {
    title: 'Backend Development',
    description:
      'RESTful APIs with Node.js and Express.js: authentication, database design with MongoDB and Mongoose, and third-party API integration.',
  },
  {
    title: 'Interactive Learning Products',
    description:
      'Educational games and interactive experiences using JavaScript, DOM manipulation, animation and event handling.',
  },
  {
    title: 'Desktop Apps & Automation',
    description:
      'Internal Electron.js desktop applications and Node.js automation scripts that handle large-scale file operations.',
  },
];

const About = () => (
  <Box id="about" className="content-section about-section">
    <SectionTitle>Experience &amp; About</SectionTitle>

    <Box className="about-summary">
      <Typography
        variant="body1"
        paragraph
        className="about-paragraph"
      >
        <Box component="span" className="highlight">
          MERN Stack Developer with 4+ years of experience
        </Box>{' '}
        building production web applications end to end: React interfaces,
        Node.js and Express.js APIs, and MongoDB data layers.
      </Typography>
      <Typography
        variant="body1"
        paragraph
        className="about-paragraph"
      >
        Currently an{' '}
        <Box component="span" className="highlight">
          Associate Developer at Ratna Sagar Pvt. Ltd.
        </Box>
        , where my work spans reusable components, REST APIs, authentication,
        third-party integrations, interactive learning products and internal
        automation tools.
      </Typography>
    </Box>

    <Divider aria-hidden="true" className="about-divider" />

    <Typography variant="h5" component="h3" className="about-subtitle">
      What I Do
    </Typography>

    <Box className="experience-grid">
      {experience.map((item, index) => (
        <Box key={item.title} className="experience-cell">
          <Box
            component={motion.div}
            className="experience-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Typography variant="h6" component="h4" className="experience-title">
              {item.title}
            </Typography>
            <Typography variant="body2" className="experience-description">
              {item.description}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  </Box>
);

export default About;
