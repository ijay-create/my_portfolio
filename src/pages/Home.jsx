import React from "react";
import Button from "../components/Button.jsx";
import ConnectWallet from "../components/ConnectWallet.jsx";
import profileImg from "../assets/profile.jpg"; // replace with your actual image path

const Home = () => (
  <section
    id="home"
    className="hero"
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      padding: "20px",
      textAlign: "center",
      gap: "30px",
    }}
  >
  {/* Profile Image */}
    <div
      style={{
        marginTop: "30px",
        width: "220px",
        height: "220px",
        borderRadius: "50%",
        overflow: "hidden",
        border: "4px solid #6ee7b7",
      }}
    >
      <img
        src={profileImg}
        alt="My Profile"
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </div>

    {/* Bio */}
    <div className="bio">
      <h1>Hi, I'm Ijeoma Mba.</h1>
      <p>
        I build full web applications using the MERN stack from clean, 
        responsive frontends to secure backend APIs and databases. 
        This includes authentication systems, dashboards, e-commerce features, blogs, portfolios, 
        and other real-world app functionalities.
      </p>

      {/* Buttons */}
      <div className="hero-buttons">
        <Button href="/cv.pdf" downloadLink>Download CV</Button>
        <Button href="/contact" className="secondary">Hire Me</Button>
        <Button onClick={() => alert("Connect Wallet clicked!")}>Connect Wallet</Button>
      </div>
    </div>
  </section>
);

export default Home;