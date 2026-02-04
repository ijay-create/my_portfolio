import React from "react";

// Example project data
const projects = [
  {
    title: "Crypto Dashboard",
    description: "A Web3 dashboard showing token balances and transactions.",
    image: "/projects/crypto-dashboard.png", // replace with your image path
    demo: "#",
    github: "#"
  },
  {
    title: "NFT Marketplace",
    description: "A marketplace for minting and trading NFTs using Ethereum.",
    image: "/projects/nft-marketplace.png",
    demo: "#",
    github: "#"
  },
  {
    title: "DeFi App",
    description: "A simple DeFi app for staking and yield farming.",
    image: "/projects/defi-app.png",
    demo: "#",
    github: "#"
  }
];

const Projects = () => (
  <section id="projects" className="container">
    <h1>My Projects</h1>
<div className="grid">  
      {projects.map((project, index) => (
        <div key={index} className="card">
          <img src={project.image} alt={project.title} />
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <a className="btn" href={project.demo} target="_blank" rel="noopener noreferrer">
              Live
            </a>
            <a className="btn secondary" href={project.github} target="_blank" rel="noopener noreferrer">
              Code
            </a>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Projects;