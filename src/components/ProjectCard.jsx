import React from "react";
import { Link } from "react-router";

const ProjectCard = ({ project }) => {
  return (
    <div className="bg-gray-700 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
      <div className="h-48 overflow-hidden">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">{project.title}</h3>
        <p className="text-gray-300 mb-4 line-clamp-2">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4 line-clamp-1">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 bg-gray-600 text-xs rounded-full text-gray-300"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex justify-end">
          <Link to={`/ProjectDetails/${project.id}` }
            
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md font-medium transition duration-300"
            
          >
            View More
          </Link>
          {/* <a
            href={project.codeUrl}
            className="px-4 py-2 border border-blue-400 text-blue-400 hover:bg-blue-900 hover:bg-opacity-30 rounded-md font-medium transition duration-300"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Code
          </a> */}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
