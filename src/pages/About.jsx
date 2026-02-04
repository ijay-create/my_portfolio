import React from 'react';

const About = () => (
  <section id="about" className="container" style={{ marginTop: 26 }}>
    <div className="card">
      <h2>About Me</h2>
      <p className="kv" style={{ marginTop: 8 }}>
        I’m a Full Stack Developer skilled in the MERN stack, 
        with a focus onbuilding responsive, user-friendly, and scalable web applications. 
        I enjoy turning ideas into clean, functional solutions—from intuitive frontends to secure backend APIs. 
        I’m passionate about learning, problem-solving, and creating digital experiences that feel smooth and reliable.
      </p>

      <div style={{ marginTop: 12 }}>
        <h4>Skills</h4>
        <div style={{ display: 'flex', gap: 10, marginTop: 8, flexWrap: 'wrap' }}>
          <span className="card">React</span>
          <span className="card">Git/GitHub, Vite, NPM/Yarn, Deployment (Netlify, Vercel)</span>
          <span className="card">JavaScript</span>
          <span className="card">HTML5,Tailwind, Bootstrap</span>
          <span className="card">CSS / Responsive Design</span>
          <span className="card">IPFS / Web3</span>
          <span className="card">Full Stack Tools: REST APIs, GraphQL, JWT Authentication, Web3 basics</span>
        </div>
      </div>

      <div style={{ marginTop: 12 }}>
        <h4>Experience</h4>
        <p className="kv" style={{ marginTop: 6 }}>
          Built full-stack web applications and decentralized apps, 
          handling both front-end and back-end development. 
          Open to freelance or full-time opportunities.
          </p>
      </div>
    </div>
  </section>
);

export default About;
