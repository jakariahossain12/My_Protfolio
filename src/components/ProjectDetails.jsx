import { use } from "react";
import { useParams, useNavigate } from "react-router";
import { FaArrowLeft, FaGithub, FaExternalLinkAlt, FaLinkedin, FaFacebook } from "react-icons/fa";

const projectJson = fetch("/projects.json").then((res) => res.json());

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const projects = use(projectJson);
  const project = projects.find((p) => p.id.toString() === id);

  if (!project) {
    return (
      <h2 className="text-center text-red-500 mt-10">Project Not Found</h2>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      {window.scroll(0, 0)}
      {/* Navigation Bar */}
      <nav className="fixed w-full bg-gray-800 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            {/* Back Button */}
            <div className="flex items-center">
              <button
                onClick={() => navigate(-1)}
                className="flex items-center text-gray-300 hover:text-white"
              >
                <FaArrowLeft className="mr-2" />
                Back to Portfolio
              </button>
            </div>

            {/* Social Links */}

            <div className="flex items-center space-x-4">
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
      </nav>

      {/* Main Content */}
      <div className="pt-20 pb-12 px-6 max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-2xl shadow-2xl mb-12 group">
          <img
            src={project.imageUrl}
            alt={project.name}
            className="w-full h-96 transition-all duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end p-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                {project.name}
              </h1>
              <div className="flex flex-wrap gap-2 ">
                {project.techStack.split(",").map((tech) => (
                  <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
                    {tech.trim()}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-12 gap-8">
          {/* Left Column */}
          <div className="md:col-span-8 space-y-8">
            {/* Description Card */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                <span className="w-6 h-6 bg-blue-500 rounded-full mr-3"></span>
                Project Overview
              </h2>
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                {project.description}
              </p>

              {project.detailedDescription && (
                <>
                  <h3 className="text-xl font-semibold mt-6 mb-2 text-gray-800 dark:text-gray-200">
                    Detailed Features
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {project.detailedDescription}
                  </p>
                </>
              )}
            </div>

            {/* Screenshot Gallery (Example) */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                <span className="w-6 h-6 bg-purple-500 rounded-full mr-3"></span>
                Project Gallery
              </h2>
              <div className="flex flex-wrap  gap-4">
                {project.GalleryImg.map((i, index) => (
                  <div className="" key={index}>
                    <img
                      src={`${i}`}
                      alt={`${i}`}
                      className="rounded-lg shadow-md hover:shadow-lg transition-all cursor-zoom-in"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="md:col-span-4 space-y-6">
            {/* Quick Links Card */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 sticky  top-20">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Project Links
              </h2>
              <div className="space-y-3">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener"
                  className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
                >
                  <span className="font-medium">Live Demo</span>
                  <FaExternalLinkAlt className="text-blue-500" />
                </a>
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener"
                  className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                >
                  <span className="font-medium">Source Code</span>
                  <FaGithub className="text-gray-700 dark:text-gray-300" />
                </a>
              </div>

              <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4">
                Project Details
              </h2>
              <ul className="space-y-2">
                <li className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                  <span className="text-gray-500 dark:text-gray-400">
                    Status
                  </span>
                  <span className="font-medium">Live</span>
                </li>
                <li className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                  <span className="text-gray-500 dark:text-gray-400">
                    Last Updated
                  </span>
                  <span className="font-medium">May 2023</span>
                </li>
              </ul>
            </div>

            {/* Challenges Card */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                <span className="w-6 h-6 bg-red-500 rounded-full mr-3"></span>
                Key Challenges
              </h2>
              <ul className="space-y-3">
                {project.challenges.split(",").map((challenge, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-red-500 mr-2 mt-1">•</span>
                    <span className="text-gray-700 dark:text-gray-300">
                      {challenge.trim()}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Future Improvements Section */}
        <div className="mt-12 bg-gradient-to-r from-blue-500/10 to-purple-500/10 dark:from-blue-900/30 dark:to-purple-900/30 p-8 rounded-2xl">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-6">
            Future Vision
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {project.futurePlans.split(",").map((plan, i) => (
              <div
                key={i}
                className="bg-white/80 dark:bg-gray-800/80 p-6 rounded-xl backdrop-blur-sm border border-white/30 shadow-sm hover:shadow-md transition-all"
              >
                <h3 className="font-semibold text-lg mb-2 text-gray-800 dark:text-white">
                  {plan.trim()}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Planned enhancement to improve user experience and
                  functionality.
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
