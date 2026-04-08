import { FaGithub, FaFolder } from "react-icons/fa";
import {
  SiRust,
  SiSpotify,
  SiReact,
  SiTailwindcss,
  SiJavascript,
} from "react-icons/si";

export default function ProjectCard({
  projectName,
  description,
  stack,
  dominantStack,
  githubLink,
}) {
  const techIcons = {
    Rust: <SiRust className="text-orange-500 mr-2" />,
    SpotifyAPI: <SiSpotify className="text-green-500 mr-2" />,
    React: <SiReact className="text-blue-400 mr-2" />,
    Tailwind: <SiTailwindcss className="text-cyan-400 mr-2" />,
    Javascript: <SiJavascript classname="text-yellow-500 mr-2" />,
  };
  return (
    <div className="flex flex-col border rounded-[10px] max-w-[550px] p-[10px]">
      {/* Project Title */}
      <div className="flex  justify-between p-[20px] text-[#8c6d31]">
        {projectName}
        {dominantStack && techIcons[dominantStack]}
      </div>

      {/* Project Details */}
      <div className="bg-[#000000] p-[16px] rounded-[10px] text-[15px] text-[#808080]">
        <h5>{`/**`}</h5>
        <div className="border-l pl-[15px]">
          <p>* Name: {projectName}</p>
          <p>* {description}</p>
          <p>* Stack: {stack}</p>
        </div>
        <h5>{`**/`}</h5>

        {/* GitHub Link */}
        {githubLink && (
          <div
            className="bg-[#8c6d31] cursor-pointer px-[10px] mt-2 w-max"
            onClick={() => window.open(githubLink, "_blank")}
          >
            <p className="text-[#000000]">see the project</p>
          </div>
        )}
      </div>
    </div>
  );
}
