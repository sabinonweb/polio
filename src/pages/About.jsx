import { useEffect, useState } from "react";
// import FileExplorer from "./FileExplorer";

const codeLines = [
  "const sabin = {",
  "  name: 'Sabin Ranabhat',",
  "  role: 'Full Stack Developer',",
  " interests: 'Systems', Blockchain'",
  "  skills: ['Rust', 'Blockchain', 'React', 'Node', 'Python'],",
  "  passion: 'Building cool things',",
  "  location: 'Pokhara, Nepal',",
  "  github: 'https://github.com/sabinonweb',",
  "  projects: ['PlantGo', 'Yuck_Premium', 'StuddyBuddy', 'Pngme'],",
  "  hobbies: ['Music', 'Gaming', 'Open Source', 'Learning new tech'],",
  "  greet: function() {",
  "    console.log(`Hello! I am ${this.name}, welcome to my terminal portfolio.`);",
  "  },",
  "};",
  "",
  "sabin.greet();",
  "console.log('Check out my projects and skills above!');",
  "console.log('Feel free to reach out via email or GitHub.');",
];

export default function About() {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible((v) => {
        if (v < codeLines.length) return v + 1;
        clearInterval(interval);
        return v;
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex">
      <div className="text-green-400 font-mono p-6">
        {codeLines.slice(0, visible).map((line, i) => (
          <div key={i}>{line}</div>
        ))}
        <span className="animate-pulse">█</span>
      </div>
      {/* <div> */}
      {/* <FileExplorer />
      </div> */}
    </div>
  );
}
