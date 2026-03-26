import "./App.css";
import profileimg from "./image/Muhammad-Noman.png";

import "./index.css";

function App() {
  // MY Data
  const developers = [
    {
      name: "Muhammad Noman",
      profession: "Frontend Developer",
      experience: 2,
      bio: "Passionate about building modern UI with React.",
      image: "./image/Muhammad-Noman.png",
      skills: ["HTML", "CSS", "Boostrap", "JavaScript", "React"],
    },
    {
      name: " Muhammad Rizwan ",
      profession: "Backend Developer",
      experience: 3,
      bio: "Loves working with Node.js and databases.",
      image: "./image/Muhammad-Noman.png",
      skills: ["Node.js", "Express", "MongoDB"],
    },
    {
      name: "Muhammad Faizan",
      profession: "Full Stack Developer",
      experience: 4,
      bio: "Enjoys building complete web applications.",
      image: "./image/Muhammad-Noman.png",
      skills: ["React", "Node.js", "MySQL"],
    },
  ];

  return (
    <>
      <h1 style={{ textAlign: "center", color: "blue" }}>Developer Profiles</h1>

      <div className="container">
        {developers.map((dev, index) => (
          <div key={index} className="profile-card">
            {/* Image */}
            <img src={profileimg} alt="profile" className="profile-image" />

            {/* Name */}
            <h2 className="profile-name">{dev.name}</h2>

            {/* Profession + Experience */}
            <p>{dev.profession}</p>
            <p>{dev.experience} years experience</p>

            {/* Bio */}
            <p>{dev.bio}</p>

            {/* Skills */}
            <ul className="skills-list">
              {dev.skills.map((skill, i) => (
                <li key={i}>{skill}</li>
              ))}
            </ul>

            {/* Button */}
            <button className="contact-button" style={{ marginTop: "10px" }}>
              Contact Me
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
