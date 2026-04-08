import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  return (
    <div className="flex w-full justify-around mt-6 text-white flex-wrap py-[30px] gap-[10px]">
      <ProjectCard
        projectName="Yuck_Premium"
        description="A command-line app to download music tracks, playlists, and albums from Spotify."
        stack="Rust, SpotifyAPI"
        dominantStack="Rust"
        githubLink="https://github.com/sabinonweb/Yuck_Premium"
      />

      <ProjectCard
        projectName="PlantGo"
        description="Plant identification and gamified learning mobile application built with Flutter, Rust and Go."
        stack="Rust, Flutter, Python, Go"
        dominantStack="Rust"
        githubLink="https://github.com/sabinonweb/plant-go"
      />

      <ProjectCard
        projectName="Don't_Spill_The_Tea"
        description="An extension that extracts images from the screen to analyze them for violent or NSFW content."
        stack="Javascript"
        dominantStack="Javascript"
        githubLink="https://github.com/Don-t-spill-the-Tea/tea_extension"
      />

      <ProjectCard
        projectName="sabinnylol"
        description="sabinnylol is a lightweight, high-performance URL command shortener built using Rust and Actix-web, inspired by Bunnylol (used at Facebook). It allows users to use shorthand commands like gh and tw to instantly navigate to dynamically generated URLs."
        stack="Rust"
        dominantStack="Rust"
        githubLink="https://github.com/sabinonweb/sabinnylol"
      />
    </div>
  );
}
