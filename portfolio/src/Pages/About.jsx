import Portratt from "../Images/Portratt2.jpg";
import AboutCard from "../Components/AboutCard";
import { useState } from "react";
import { Mountain, Gamepad2, Layers } from "lucide-react";
import TravelingImg from "../Images/traveling-img1.jpg";
import TravelingImg2 from "../Images/traveling-img2.jpg";
import TravelingImg3 from "../Images/traveling-img3.jpg";
import { createPortal } from "react-dom";

const hobbies = [
  { name: "Climbing", icon: Mountain },
  { name: "Card Games", icon: Layers },
  { name: "Gaming", icon: Gamepad2 },
];

const About = () => {
  const [showMore, setShowMore] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  return (
    <main>
      <div className="max-w-5xl mx-auto mt-10 px-4">
        <img
          src={Portratt}
          alt="Portratt"
          className="w-42 h-42 rounded-full object-cover mx-auto border-4 border-border"
        ></img>
        <h1 className="text-5xl font-bold text-center text-heading mt-4">
          About Me
        </h1>
        <p className="text-lg text-center mt-4 max-w-2xl mx-auto text-text">
          From experimenting with GameMaker at the age of 12 to developing
          complete web and mobile applications with modern technologies, my
          journey in programming has always been driven by solving real world
          problems. With the help of AI, creating huge projects has never been
          easier, however my highest priority has always been to become the best
          programmer I can be, and to keep learning new things.
        </p>
        <button
          onClick={() => setShowMore(!showMore)}
          className="px-6 py-2 font-semibold rounded-lg shadow-md hover:scale-105 transition-transform duration-300 bg-surface text-text center mx-auto mt-6 block"
        >
          {showMore ? "Show Less" : "Show More"}
        </button>
      </div>

      {showMore && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-7xl mx-auto mt-12 md:mt-20 px-4 pb-10">
          <AboutCard className="md:col-span-2">
            <h2 className="text-heading text-2xl font-bold">
              Education & Experience
            </h2>

            <div className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-4 mt-5">
              <span className="text-heading font-semibold">2022 - 2023</span>

              <p className="text-text">
                Front-end development studies at Sundsgårdens folkhögskola.
              </p>

              <span className="text-heading font-semibold">2023 - 2024</span>

              <p className="text-text">
                Back-end development studies at Sundsgårdens folkhögskola.
              </p>

              <span className="text-heading font-semibold">2024 - 2025</span>

              <p className="text-text">
                JavaScript/React Teacher at Sundsgårdens
              </p>
            </div>
          </AboutCard>

          <AboutCard className="md:col-span-2">
            <h2 className="text-heading text-2xl font-bold">My journey</h2>
            <p className="text-text mt-3">
              My interest in programming started at a very young age, but I
              didn't jump in to it straight away. I started with GameMakers own
              programming language GML. And this kind of gave me the basics I
              needed to start learning other things. At the age of 16 I started
              experimenting with JavaScript. I began building my own small
              projects like calculators, small games and other small web
              applications. After I graduated high school I started studying
              front-end development at Sundsgårdens folkhögskola. After a year
              of studying front-end development I decided to continue my studies
              and learn back-end development as well, which then later led to me
              becoming a JavaScript/React teacher at Sundsgårdens folkhögskola.
            </p>
          </AboutCard>

          <section className="col-span-full">
            <div className="flex flex-wrap justify-center gap-5">
              <AboutCard className="w-50 text-center">
                <i className="devicon-react-original text-6xl text-blue-500"></i>
                <h2 className="text-heading text-xl font-bold">React</h2>
              </AboutCard>

              <AboutCard className="w-50 text-center">
                <i className="devicon-typescript-plain text-6xl text-blue-500"></i>
                <h2 className="text-heading text-xl font-bold">TypeScript</h2>
              </AboutCard>

              <AboutCard className="w-50 text-center">
                <i className="devicon-firebase-plain text-6xl text-yellow-500"></i>
                <h2 className="text-heading text-xl font-bold">Firebase</h2>
              </AboutCard>

              <AboutCard className="w-50 text-center">
                <i className="devicon-tailwindcss-plain text-6xl text-blue-500"></i>
                <h2 className="text-heading text-xl font-bold">Tailwind CSS</h2>
              </AboutCard>
            </div>
          </section>

          <section className="col-span-full lg:col-start-2 lg:col-span-2">
            <h2 className="text-heading text-2xl font-bold text-center mb-5">
              Favourite technologies
            </h2>
            <p className="text-text text-center">
              React, Node.js, Firebase, GitHub Copilot, TypeScript, Tailwind
              CSS. These are just some of the technologies I enjoy working with,
              and I am always eager to learn more and explore new tools and
              frameworks in the ever-evolving world of web development.
            </p>
          </section>

          <AboutCard className="md:col-span-2">
            <h2 className="text-heading text-xl font-bold">
              Exploring the world
            </h2>
            <p className="text-text">
              Travelling solo through Southeast Asia for four months taught me
              to adapt to new environments, embrace challenges and step outside
              my comfort zone.
            </p>
            <div className="grid grid-cols-3 gap-3 mt-5">
              {[TravelingImg, TravelingImg2, TravelingImg3].map((image) => (
                <button
                  key={image}
                  onClick={() => setSelectedImage(image)}
                  className="cursor-zoom-in"
                  aria-label="View full image"
                >
                  <img
                    src={image}
                    alt="Traveling"
                    className="w-full aspect-[4/3] object-cover rounded-lg hover:opacity-80 transition-opacity"
                  />
                </button>
              ))}
            </div>
          </AboutCard>

          <AboutCard className="md:col-span-2">
            <h2 className="text-heading text-xl font-bold">Beyond the code</h2>
            <p className="text-text">
              Outside of programming, I enjoy climbing, gaming and playing
              trading card games with friends.
            </p>
            <div className="flex flex-wrap gap-4 mt-4 justify-center">
              <div className="bg-border p-5 border-2 rounded-lg border-border">
                <Mountain size={32} className="text-blue-500" />
                <p className="text-text">Climbing</p>
              </div>
              <div className="bg-border p-5 border-2 rounded-lg border-border">
                <Gamepad2 size={32} className="text-green-500" />
                <p className="text-text">Gaming</p>
              </div>
              <div className="bg-border p-5 border-2 rounded-lg border-border">
                <Layers size={32} className="text-purple-500" />
                <p className="text-text">Trading Card Games</p>
              </div>
            </div>
          </AboutCard>

          <AboutCard className="md:col-span-full flex flex-col items-center justify-center">
            <h2 className="text-heading text-xl font-bold">What's next?</h2>
            <p className="text-text">
              I'm looking for an opportunity to grow as a software developer,
              collaborate with passionate people and contribute to meaningful
              projects.
            </p>
            <div className="flex gap-4 mt-4">
              <button className="bg-border text-heading px-4 py-2 rounded-3xl hover:bg-blue-600">
                CV
              </button>
              <button className="bg-border text-heading px-4 py-2 rounded-3xl hover:bg-blue-600">
                Resume
              </button>
            </div>
          </AboutCard>
        </div>
      )}
      {selectedImage &&
        createPortal(
          <div
            className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-5 cursor-zoom-out"
            onClick={() => setSelectedImage(null)}
          >
            <img
              src={selectedImage}
              alt="Traveling"
              className="max-w-full max-h-[90vh] object-contain rounded-lg cursor-default"
              onClick={(e) => e.stopPropagation()}
            />

            <button
              className="absolute top-5 right-5 text-white text-3xl cursor-pointer"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image"
            >
              &times;
            </button>
          </div>,
          document.body,
        )}
    </main>
  );
};

export default About;
