import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const skills = [
    "HTML", 
    "CSS",
    "JavaScript",
    "React",
    "Python"
  ];

  const projects = [
    {
      title: "Personal Portfolio Website",
      description: "A personal website to showcase my skills and projects."
    },
    {
      title: "Personal Expense Tracker",
      description: "An application to manage and track daily expenses."
    },
    {
      title: "Recipe Sharing Platform",
      description: "A platform to share and explore different recipes."
    }
  ];

  function handleSubmit(e) {
    e.preventDefault();
    alert("Thank you for contacting me!");
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div>
      <nav className="navbar">
        <h2>My Portfolio</h2>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home" className="home">
        <h1>Hello, I'm Joshna Kethireddy</h1>
        <h3>B.Tech CSE-AIML Student | Aspiring Web Developer</h3>
        <p>Welcome to my personal portfolio website!</p>
        <a href="#contact" className="btn">Contact Me</a>
      </section>

      <section id="about">
        <h2>About Me</h2>
        <p>
          I am a B.Tech CSE-AIML student interested in
          Artificial Intelligence, Machine Learning and Web Development.
        </p>
        <p><b>College:</b> Sreenidhi University</p>
        <p><b>Course:</b> B.Tech CSE-AIML</p>
        <p><b>Year:</b> 2nd Year</p>
      </section>

      <section id="skills">
        <h2>My Skills</h2>
        <div className="skills-container">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>{skill}</div>
          ))}
        </div>
      </section>

      <section id="projects">
        <h2>My Projects</h2>
        <div className="projects-container">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href="#contact" className="btn">View Project</a>
            </div>
          ))}
        </div>
      </section>

      <section id="contact">
        <h2>Contact Me</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <textarea
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
          <button type="submit">Send Message</button>
        </form>
        <p>Email:joshnakethireddy@gmail.com</p>
      </section>

      <footer>
        <p>© 2026 Joshna Kethireddy. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;