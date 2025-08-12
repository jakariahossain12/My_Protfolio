import React, { useState, useEffect, useRef, use } from "react";
import emailjs from "emailjs-com";
import { ReactTyped } from "react-typed";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaReact,
  FaNodeJs,
  FaFileDownload,
  FaHtml5,
  FaCss3Alt,
  FaFacebook,
} from "react-icons/fa";
import {
  SiJavascript,
  SiMongodb,
  SiTailwindcss,
  SiExpress,
} from "react-icons/si";
import ProjectCard from "./components/ProjectCard";
import "./App.css";
import toast, { Toaster } from "react-hot-toast";

const project = fetch("/projects.json").then((res) => res.json());

const App = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const projects = use(project);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const sections = ["home", "about", "skills", "projects", "contact"];

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop - 300 &&
            scrollPosition < offsetTop + offsetHeight - 300
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  // const projects = [
  //   {
  //     id: 1,
  //     title: "E-commerce Platform",
  //     description:
  //       "A full-stack e-commerce application with product filtering, cart functionality, and admin dashboard.",
  //     technologies: ["React", "Node.js", "MongoDB", "Express"],
  //     imageUrl:
  //       "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/b8d0ba27-4317-4571-b670-71974082eb47.png",
  //     demoUrl: "#",
  //     codeUrl: "#",
  //   },
  //   {
  //     id: 2,
  //     title: "Task Management App",
  //     description:
  //       "A productivity application for managing tasks with drag-and-drop functionality and team collaboration.",
  //     technologies: ["React", "Firebase", "TailwindCSS"],
  //     imageUrl:
  //       "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/4d739a7e-7c3f-48fe-8d7e-b75820081bd3.png",
  //     demoUrl: "#",
  //     codeUrl: "#",
  //   },
  //   {
  //     id: 3,
  //     title: "Social Media Dashboard",
  //     description:
  //       "Analytics dashboard for social media metrics with interactive charts and data visualization.",
  //     technologies: ["React", "D3.js", "Node.js"],
  //     imageUrl:
  //       "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/f2dfad40-7f99-4caf-90d9-d24fb5785cdd.png",
  //     demoUrl: "#",
  //     codeUrl: "#",
  //   },
  // ];

  const skills = [
    { name: "HTML5", icon: <FaHtml5 className="text-4xl" /> },
    { name: "CSS3", icon: <FaCss3Alt className="text-4xl" /> },
    { name: "JavaScript", icon: <SiJavascript className="text-4xl" /> },
    { name: "React", icon: <FaReact className="text-4xl" /> },
    { name: "TailwindCSS", icon: <SiTailwindcss className="text-4xl" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-4xl" /> },
    { name: "Express.js", icon: <SiExpress className="text-4xl" /> },
    { name: "MongoDB", icon: <SiMongodb className="text-4xl" /> },
  ];

  // email send handler
  const form = useRef();
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_kiqh52p",
        "template_h3d5zrv",
        form.current,
        "h6Hc2Ji_IpwZo6Ecf"
      )
      .then(
        () => {
          toast.success("Message sent!");
        },
        (error) => {
          toast.error("Failed to send message.", error.message);
        }
      );
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      {/* Navigation */}
      <nav className="fixed w-full bg-gray-800 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span className="text-xl font-bold text-blue-400">
                Md Jakaria
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              {["home", "about", "skills", "projects", "contact"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`px-3 py-2 rounded-md text-sm font-medium ${
                      activeSection === item
                        ? "text-blue-400 bg-gray-900"
                        : "text-gray-300 hover:text-white hover:bg-gray-700"
                    }`}
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </button>
                )
              )}
            </div>
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
                aria-controls="mobile-menu"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                {!isMenuOpen ? (
                  <svg
                    className="block h-6 w-6"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                ) : (
                  <svg
                    className="block h-6 w-6"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden" id="mobile-menu">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {["home", "about", "skills", "projects", "contact"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left ${
                      activeSection === item
                        ? "text-blue-400 bg-gray-900"
                        : "text-gray-300 hover:text-white hover:bg-gray-700"
                    }`}
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </button>
                )
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-800 to-gray-900"
      >
        <div className="max-w-7xl mx-auto">
          <div className="md:flex items-center justify-between">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Hi, I'm <span className="text-blue-400">Md Jakaria</span>
              </h1>
              <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-gray-300">
                <ReactTyped
                  strings={["Full Stack Web Developer"]}
                  typeSpeed={70}
                  backSpeed={50}
                  loop
                />
              </h2>

              <p className="text-lg mb-8 text-gray-300">
                I build exceptional digital experiences with modern web
                technologies.
              </p>
              <div className="flex space-x-4">
                <button
                  onClick={() => scrollToSection("projects")}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition duration-300"
                >
                  View My Work
                </button>
                {/* <button
                  onClick={() => scrollToSection("contact")}
                  className="px-6 py-3 border border-blue-400 text-blue-400 hover:bg-blue-900 hover:bg-opacity-30 rounded-lg font-medium transition duration-300"
                >
                  Contact Me
                </button> */}
                <button
                  // onClick={handleDownload}
                  className="relative overflow-hidden group px-6 py-3 hover:bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-medium transition-all duration-500 shadow-lg hover:shadow-blue-500/30"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <FaFileDownload className="text-xl animate-bounce" />
                    Get My Resume
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></span>
                </button>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-blue-400 shadow-xl">
                <img
                  src="/profile.jpg"
                  alt="Professional portrait of Md Jakaria"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">
            <span className="border-b-4 border-blue-400 pb-2">About Me</span>
          </h2>
          <div className="md:flex items-center">
            <div className="md:w-1/3 mb-8 md:mb-0 flex justify-center">
              <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-blue-400">
                <img
                  src="/profile.jpg"
                  alt="Md Jakaria working as a web developer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="md:w-2/3 md:pl-12">
              <p className="text-lg mb-6">
                I'm a passionate full-stack web developer who recently completed
                the Programming Hero Level 1 course. I specialize in creating
                modern, responsive web applications using cutting-edge
                technologies.
              </p>
              <p className="text-lg mb-6">
                With expertise in both front-end (React, JavaScript) and
                back-end (Node.js, Express, MongoDB) development, I bring ideas
                to life with clean, efficient code and thoughtful user
                experiences.
              </p>
              <p className="text-lg">
                When I'm not coding, you can find me exploring new technologies,
                contributing to open-source projects, or mentoring aspiring
                developers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">
            <span className="border-b-4 border-blue-400 pb-2">My Skills</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="flex flex-col items-center p-6 bg-gray-800 rounded-lg hover:bg-gray-700 transition duration-300"
              >
                <div className="text-blue-400 mb-4">{skill.icon}</div>
                <h3 className="text-xl font-semibold">{skill.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">
            <span className="border-b-4 border-blue-400 pb-2">My Projects</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">
            <span className="border-b-4 border-blue-400 pb-2">
              Get In Touch
            </span>
          </h2>
          <div className="md:flex justify-between">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h3 className="text-2xl font-semibold mb-6">
                Contact Information
              </h3>
              <p className="mb-6 text-gray-300">
                Feel free to reach out if you're looking for a developer, have a
                question, or just want to connect.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <a
                    href="mailto:kjakria53@gmail.com"
                    className="flex items-center"
                  >
                    <svg
                      className="h-6 w-6 text-blue-400 mr-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    <span>kjakaria53@gmail.com</span>
                  </a>
                </div>
                <div className="flex items-center">
                  <a
                    href="https://wa.me/8801877639415"
                    className="flex items-center"
                  >
                    <svg
                      className="h-6 w-6 text-blue-400 mr-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                    <span>+880 1877639415</span>
                  </a>
                </div>
              </div>
              <div className="mt-8">
                <h3 className="text-xl font-semibold mb-4">Follow Me</h3>
                <div className="flex space-x-4">
                  <a
                    target="_blank"
                    href="https://github.com/jakariahossain12"
                    className="text-gray-400  hover:text-blue-400  transition duration-300"
                  >
                    <FaGithub className="text-2xl" />
                  </a>
                  <a
                    target="_blank"
                    href="https://github.com/jakariahossain12"
                    className="text-gray-400 hover:text-blue-400 transition duration-300"
                  >
                    <FaLinkedin className="text-2xl" />
                  </a>
                  <a
                    target="_blank"
                    href="https://www.facebook.com/jakaria.khan.1848816"
                    className="text-gray-400 hover:text-blue-400 transition duration-300"
                  >
                    <FaFacebook className="text-2xl" />
                  </a>
                </div>
              </div>
            </div>
            <div className="md:w-1/2">
              <form ref={form} onSubmit={sendEmail} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition duration-300"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <span className="text-lg font-bold text-blue-400">Md Jakaria</span>
            <p className="text-gray-400 mt-1">Full Stack Web Developer</p>
          </div>
          <div>
            <p className="text-gray-400">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </div>
        </div>
      </footer>
      <Toaster />
    </div>
  );
};

export default App;
