import React from "react";
import { ExternalLink, Github, Code, Layout } from "lucide-react"; 
import projectimg from '../../assets/projectone.png'
import projectimgtwo from '../../assets/projecttwo.png'
import projectimhthree from '../../assets/projectthree.png'

const projectone = projectimg;
const projecttwo = projectimgtwo;
const projectthree = projectimhthree;

const projectData = [
  {
    id: 1,
    title: "E-commerce Platform UI",
    description: "A responsive and feature-rich user interface for a modern online store, built with speed and accessibility in mind.",
    tech: ["React", "Redux", "Tailwind CSS", "Firebase"],
 
    imageUrl: projectone, 
    liveLink: "http://innovate-four-nine.vercel.app/",
    githubLink: "https://github.com/user/ecom-ui", 
  },
  {
    id: 2,
    title: "Task Management App",
    description: "A simple, single-page application (SPA) for managing daily tasks and productivity tracking, utilizing local storage.",
    tech: ["React", "Context API", "JavaScript", "Local Storage"],
    imageUrl: projectthree, 
    liveLink: "https://tudo-app-swart.vercel.app/", 
    githubLink: "https://github.com/myuser/task-app", 
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description: "Fetches and displays real-time weather data for global cities using a public API, with a clean, animated interface.",
    tech: ["React", "API", "Axios", "Emotion CSS"],
    imageUrl: projecttwo, 
    liveLink: "https://weather-demo.vercel.app", 
    githubLink: "https://github.com/myuser/weather-dashboard", 
  },
 
 
];

const Projects = () => {
  return (
    <section id="projects" className="bg-slate-200 py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* === Section Title === */}
        <div className="text-center pb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-san text-slate-800">
            My Creative Endeavors
          </h2>
          <p className="font-san w-auto max-w-2xl mx-auto text-lg text-slate-600 mt-4">
           These are some of the most significant projects I’ve worked on—each one showcasing my expertise in frontend development. Every project reflects my passion for crafting clean, modern interfaces and my ability to solve real-world problems through thoughtful design and development.
          </p>
        </div>

        {/* === Projects Grid === */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {projectData.map((project) => (
            <div 
              key={project.id}
              className="bg-white rounded-xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 flex flex-col group" 
            >
              
              {/* === Project Image === */}
              <div className="h-48 rounded-t-xl overflow-hidden relative shadow-md">
                {project.imageUrl ? (
                  <img 
                    src={project.imageUrl} 
                    alt={`${project.title} Screenshot`} 
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" // Image zoom on hover
                  />
                ) : (
                  // Placeholder if no image URL is provided
                  <div className="w-full h-full bg-sky-50 flex items-center justify-center text-sky-300 text-lg font-semibold">
                    <Layout size={40} className="mr-2" /> No Image
                  </div>
                )}
               
              </div>

              {/* === Project Content === */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-slate-800 mb-2">{project.title}</h3>
                <p className="text-slate-600 mb-4 flex-grow text-sm md:text-base">{project.description}</p>
                
                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-2 mb-6 border-t pt-4 border-slate-100">
                  {project.tech.map((techItem) => (
                    <span 
                        key={techItem} 
                        className="flex items-center gap-1 bg-sky-100 text-sky-800 text-xs font-semibold px-3 py-1 rounded-full shadow-sm" 
                    >
                      <Code size={14} /> {techItem}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex flex-wrap gap-3 mt-auto justify-center md:justify-start">
                  
                  {/* Live Demo Link */}
                  {project.liveLink && project.liveLink !== "#" && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-sky-500 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300 hover:bg-sky-600 shadow-md hover:shadow-lg text-sm flex-grow md:flex-none justify-center" 
                    >
                      <ExternalLink size={18} /> Live Demo
                    </a>
                  )}
                  
                  {/* GitHub Link */}
                  {project.githubLink && project.githubLink !== "#" && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 border border-sky-500 text-sky-500 font-semibold py-2 px-4 rounded-lg transition-colors duration-300 hover:bg-sky-50 hover:text-sky-700 text-sm flex-grow md:flex-none justify-center" // Flex-grow for mobile full width
                    >
                      <Github size={18} /> Code
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
