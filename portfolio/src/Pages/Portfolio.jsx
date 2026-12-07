import React from "react";
import Card from "../Components/Card";
import ProjectModule from "../Components/ProjectModule"; // Importing the ProjectPopup component
import { useState } from "react";
import projects from "../Data/projects"; // Importing the projects data

const Portfolio = () => {
  const [preview, setPreview] = useState(false); // State to control the preview of projects
  const [previewBtn, setPreviewBtn] = useState("Show Projects"); // State to control the button text
  const [search, setSearch] = useState(""); // State to control the search input
  const [module, setModule] = useState(false); // State to control the popup visibility
  const [moduleData, setModuleData] = useState({}); // State to control the popup data

  // Function to toggle the preview of projects
  // and change the button text accordingly
  const changePreview = () => {
    setPreview(!preview);
    if (!preview) {
      setPreviewBtn("Hide projects");
    } else {
      setPreviewBtn("Show Projects");
    }
  };

  // Function to open the project module
  // This function would likely set the state to show the module with project details
  const showModule = (project) => {
    setModule(true);
    setModuleData({
      title: project.title,
      info: project.info,
      tags: project.tags,
      video: project.video || null,
      images: project.images || [],
      overView: project.overView || "",
      technicalChallenges: project.technicalChallenges || "",
      solution: project.solution || "",
    });
  };

  // Function to close the project module
  // This function would likely set the state to hide the module
  const closeModule = () => {
    setModule(false);
  };

  return (
    <div>
      {/* Header section with title and description */}
      <h1 className="text-5xl font-bold text-center text-shadow-lg/20 text-gray-50 mt-10">
        My Portfolio
      </h1>
      <p className="text-lg text-center mt-4 max-w-2xl mx-auto text-gray-300">
        Here are some of my projects that I have worked on. Each project
        showcases my skills in programming, design, and problem-solving.
      </p>
      <div className="flex justify-center mt-6">
        {/* Button to toggle the preview of projects */}
        <button
          onClick={changePreview}
          className="px-6 py-2 font-semibold rounded-lg shadow-md hover:scale-105 transition-transform duration-300 bg-surface text-text"
        >
          {previewBtn}
        </button>
      </div>
      {/*If preview is true, show the input*/}
      {preview && (
        <div className="flex justify-center mt-8 max-w-7xl mx-auto">
          <input
            type="text"
            className="border border-border rounded-lg px-4 py-2 w-1/3 bg-border placeholder:text-text text-heading"
            placeholder="Search technology..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      )}
      {/*If preview is true, show the projects*/}
      {/* Filter projects based on the search input and map over them to create cards */}
      {/* The projects are filtered based on the tags that include the search input */}
      {preview && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-6 mt-8 max-w-7xl mx-auto px-4 mb-20">
          {projects
            .filter((project) =>
              project.tags.some((tag) =>
                tag.toLowerCase().includes(search.toLowerCase()),
              ),
            )
            .map((project, index) => (
              <Card
                key={index}
                pTitle={project.title}
                pTags={project.tags}
                pOverView={project.overView}
                pImage={project.images?.[0]} // Pass the first image if available
                onClick={() => showModule(project)}
              />
            ))}
        </div>
      )}
      {/* If module is true, show the project module */}
      {module && (
        <ProjectModule
          pTitle={moduleData.title}
          pTags={moduleData.tags}
          pVideo={moduleData.video}
          pImages={moduleData.images}
          pOverView={moduleData.overView}
          pTechnicalChallenges={moduleData.technicalChallenges}
          pSolution={moduleData.solution}
          onClick={closeModule}
        />
      )}
    </div>
  );
};

export default Portfolio;
