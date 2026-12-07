import botVideo from "../videos/aqworlds-bot.mp4"; // Import the video file
import GenesisImage1 from "../Images/Genesis-design1.png";
import GenesisImage2 from "../Images/Genesis-design2.png";
import GenesisImage3 from "../Images/Genesis-design3.png";
import GenesisImage4 from "../Images/Genesis-design4.png";
import ResponsiveImage1 from "../Images/Responsive-design1.png";
import WebsiteImage1 from "../Images/Website-design-image.png";
import WebsiteVideo1 from "../videos/Website-design-video.mp4"; // Import the video file
import AQWorldsBotImage1 from "../Images/aqworlds-bot-image1.png"; // Import the image file
import AQWorldsBotImage2 from "../Images/aqworlds-bot-image2.png"; // Import the image file

const projects = [
  {
    title: "Social Application",
    tags: [
      "#JavaScript",
      "#React Native",
      "#Tailwind",
      "#CSS",
      "#Firebase",
      "#Expo",
    ],
    overView:
      "A location-based social mobile application designed to help people discover, connect and interact with others nearby. ",
    technicalChallenges:
      "The difficulty is always coming back to a project like this. The scale alone is challenging, but writing code in React Native and making it work on both iOS and Android is a complex task. The radar feature was particularly challenging, as it required real-time location tracking and smooth animations.",
    solution:
      "I implemented a low-pass filter to smooth compass readings, creating a more stable and responsive radar experience.",
  },
  {
    title: "Game bot",
    tags: ["#TypeScript", "#Electron", "#Tailwind", "#CSS", "#React"],
    video: botVideo,
    images: [AQWorldsBotImage1, AQWorldsBotImage2],
    overView:
      "A desktop automation application developed for AdventureQuest Worlds. The application provides a graphical user interface that allows users to automate repetitive in-game tasks. https://github.com/GrumblePuddle/AQWorlds-bot",
    technicalChallenges:
      "One of the main challenges was translating user-configured actions into reliable automated sequences.",
    solution:
      "I developed automation logic that executes repetitive actions through a desktop interface, reducing the need for manual input.",
  },
  {
    title: "Real-Estate-Marketplace",
    tags: ["#JavaScript", "#React", "#Tailwind", "#CSS", "#Firebase"],
    overView:
      "A real estate marketplace designed to allow users to browse, search and publish properties for sale. The project focuses on creating a clean user experience supported by authentication and database integration. https://github.com/GrumblePuddle/real-estate-marketplace",
    technicalChallenges:
      "One of the challenges was keeping search filters synchronized with the application's state and URL.",
    solution:
      "I implemented URL-based filtering using React Router's search parameters, allowing users to share filtered search results and retain their filters when refreshing the page.",
  },
  {
    title: "Genesis-Design",
    tags: ["#HTML", "#CSS"],
    overView:
      "This was a project I was doing for School. The goal was to create a responsive figma design for a fictional company called Genesis Design. https://github.com/GrumblePuddle/Genesis-design",
    technicalChallenges:
      "The challenge in this project was to get everything to be the correct size with the help of grid and flexbox. I also had to make sure that the design was responsive and looked good on all screen sizes.",
    solution:
      "I used CSS grid and flexbox to create a responsive layout that adapts to different screen sizes. I also used media queries to adjust the design for smaller screens.",
    images: [GenesisImage1, GenesisImage2, GenesisImage3, GenesisImage4],
  },
  {
    title: "Responsive-Design",
    tags: ["#HTML", "#CSS", "SCSS"],
    overView:
      "School project focusing on creating a responsive figma design with pure HTML and CSS. https://github.com/GrumblePuddle/Responsive-design",
    technicalChallenges: "",
    solution: "",
    images: [ResponsiveImage1],
  },
  {
    title: "Website-Design",
    tags: ["#HTML", "#CSS", "SCSS"],
    overView:
      "School project focusing on creating a responsive website design with pure HTML and CSS. https://github.com/GrumblePuddle/Website-design",
    technicalChallenges:
      "We had a time frame of 10 hours to complete the project.",
    solution: "Not so much a technical challenge, but a time challenge.",
    images: [WebsiteImage1],
    video: WebsiteVideo1,
  },
];

export default projects;
