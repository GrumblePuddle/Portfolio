import React from "react";

const technologies = [
  {
    id: 1,
    title: "React",
    icon: "devicon-react-original colored",
  },
  {
    id: 2,
    title: "TypeScript",
    icon: "devicon-typescript-plain colored",
  },
  {
    id: 3,
    title: "JavaScript",
    icon: "devicon-javascript-plain colored",
  },
  {
    id: 4,
    title: "HTML5",
    icon: "devicon-html5-plain colored",
  },
  {
    id: 5,
    title: "CSS3",
    icon: "devicon-css3-plain colored",
  },
  {
    id: 6,
    title: "Firebase",
    icon: "devicon-firebase-plain colored",
  },
  {
    id: 7,
    title: "Node.js",
    icon: "devicon-nodejs-plain colored",
  },
];

const Home = () => {
  return (
    <div>
      <h2 className="text-2xl text-text text-center mt-30">PORTFOLIO</h2>
      <h1 className="text-6xl font-bold text-center text-shadow-lg/20 text-heading">
        Gustav Liffner<span className="text-violet-400">.</span>
      </h1>

      <h2 className="text-2xl text-text text-center mt-10">
        Frontend Developer
      </h2>
      <div className="flex justify-center items-center gap-6 mt-6">
        <a
          href="https://github.com/GrumblePuddle"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <i className="devicon-github-original text-3xl hover:text-gray-400 transition-colors text-heading" />
        </a>

        <a
          href="https://www.linkedin.com/in/gustav-liffner-84443a220"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Linkedin"
        >
          <i className="devicon-linkedin-plain text-3xl hover:text-gray-400 transition-colors text-heading" />
        </a>
      </div>
      <div className="w-full overflow-hidden py-6 mt-10">
        <div className="flex flex-wrap justify-center items-center gap-8 max-w-2/3 mx-auto">
          {technologies.map((tech) => (
            <div key={tech.id}>
              <i className={`${tech.icon} text-6xl`}></i>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
