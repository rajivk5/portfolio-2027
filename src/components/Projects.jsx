import {
  SiReact,
  SiRedux,
  SiReactrouter,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMongoose,
  SiJsonwebtokens,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiClerk,
  SiGreensock,
} from "react-icons/si";
import { FiExternalLink, FiGithub, FiServer, FiShare2, FiCode } from "react-icons/fi";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, A11y, Keyboard, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import projects from "./projectData";
import "./Projects.css";

/* Tech name -> brand icon + color (clean SVG icons, no emojis) */
const TECH_ICONS = {
  "React": { Icon: SiReact, color: "#61DAFB" },
  "Redux": { Icon: SiRedux, color: "#9E7BDE" },
  "React Router DOM": { Icon: SiReactrouter, color: "#F44250" },
  "Context API": { Icon: FiShare2, color: "#61DAFB" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#06B6D4" },
  "Node.js": { Icon: SiNodedotjs, color: "#5FA04E" },
  "Express.js": { Icon: SiExpress, color: "#FFFFFF" },
  "MongoDB": { Icon: SiMongodb, color: "#47A248" },
  "Mongoose": { Icon: SiMongoose, color: "#C0392B" },
  "REST API": { Icon: FiServer, color: "#E4E4E7" },
  "JWT": { Icon: SiJsonwebtokens, color: "#FB015B" },
  "JavaScript": { Icon: SiJavascript, color: "#F7DF1E" },
  "HTML5": { Icon: SiHtml5, color: "#E34F26" },
  "CSS3": { Icon: SiCss3, color: "#4A9FD8" },
  "Clerk": { Icon: SiClerk, color: "#FFFFFF" },
  "GSAP": { Icon: SiGreensock, color: "#88CE02" },
};

const Projects = () => {
  const [activeProject, setActiveProject] = useState(1);
  const [swiper, setSwiper] = useState(null);

  return (
  <section id="projects" className="projects-section" aria-labelledby="projects-heading">
    <header className="projects-header">
      <p className="projects-eyebrow">Selected Work</p>
      <h2 id="projects-heading" className="projects-title">Projects</h2>
      <p className="projects-intro">
        Production-style builds across the MERN stack — APIs, interfaces and
        interactive products. Every project links to its live version or source code.
      </p>
    </header>

    <Swiper
      className="projects-carousel"
      modules={[Autoplay, A11y, Keyboard, Pagination]}
      slidesPerView={1}
      spaceBetween={24}
      loop
      speed={650}
      grabCursor
      keyboard={{ enabled: true }}
      pagination={{ clickable: true, dynamicBullets: true }}
      autoplay={{
        delay: 4500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      onSwiper={setSwiper}
      a11y={{
        slideLabelMessage: "Project {index} of {slidesLength}",
      }}
      onSlideChange={(swiper) => setActiveProject(swiper.realIndex + 1)}
      aria-label="Selected projects"
    >
      {projects.map((project, index) => {
        const isInternalLink = project.link && project.link.startsWith("/");
        return (
          <SwiperSlide key={project.title} className="project-card-wrap">
            <article className="project-card" aria-labelledby={`project-title-${index}`}>
              <div className="project-media">
                <img
                  src={project.image}
                  alt={project.imageAlt || `Screenshot of ${project.title}`}
                  loading={index === 0 ? "eager" : "lazy"}
                />
                <span className="project-media-shade" aria-hidden="true" />
                <span className="project-number" aria-hidden="true">
                  {index + 1}
                  <span className="project-number-total"> / {projects.length}</span>
                </span>
              </div>

              <div className="project-body">
                <p className="project-featured-label">Featured project</p>
                <h3 id={`project-title-${index}`} className="project-name">
                  <span className="sr-only">Project {index + 1} of {projects.length}: </span>
                  {project.title}
                </h3>
                <p className="project-desc">{project.description}</p>

                {project.technologies && project.technologies.length > 0 && (
                  <ul className="project-tech" aria-label={`Technologies used in ${project.title}`}>
                    {project.technologies.map((tech) => {
                      const entry = TECH_ICONS[tech];
                      const Icon = entry ? entry.Icon : FiCode;
                      return (
                        <li key={tech} className="project-tech-chip">
                          <Icon
                            aria-hidden="true"
                            focusable="false"
                            style={{ color: entry ? entry.color : "#E4E4E7" }}
                          />
                          <span>{tech}</span>
                        </li>
                      );
                    })}
                  </ul>
                )}

                <div className="project-actions">
                  {project.link && (
                    <a
                      className="project-card-btn project-card-btn--primary"
                      href={project.link}
                      {...(isInternalLink
                        ? {}
                        : { target: "_blank", rel: "noopener noreferrer" })}
                      aria-label={`Open live project: ${project.title}${isInternalLink ? "" : " (opens in a new tab)"}`}
                    >
                      <FiExternalLink aria-hidden="true" focusable="false" />
                      Live
                    </a>
                  )}
                  {project.github && (
                    <a
                      className="project-card-btn"
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View source code for ${project.title} on GitHub (opens in a new tab)`}
                    >
                      <FiGithub aria-hidden="true" focusable="false" />
                      Code
                    </a>
                  )}
                </div>
              </div>
            </article>
          </SwiperSlide>
        );
      })}
    </Swiper>
    <nav className="project-thumbnails" aria-label="Choose a project">
      {projects.map((project, index) => (
        <button
          key={project.title}
          type="button"
          className={`project-thumbnail${activeProject === index + 1 ? " is-active" : ""}`}
          onClick={() => swiper && swiper.slideToLoop(index)}
          aria-label={`Show project ${index + 1}: ${project.title}`}
          aria-pressed={activeProject === index + 1}
          disabled={!swiper}
        >
          <img src={project.image} alt="" loading="lazy" />
          <span className="project-thumbnail-copy">
            <span className="project-thumbnail-title">{project.title}</span>
            <span className="project-thumbnail-description">{project.description}</span>
          </span>
        </button>
      ))}
    </nav>
    <p className="sr-only" aria-live="polite">
      Project {activeProject} of {projects.length}
    </p>
  </section>
  );
};

export default Projects;
