export function About(){
    return(
<section className="about" id="about">
  <div className="about-container">

    <div className="about-image">
      <img src='./asset/profileimage.jpeg' alt="Profile" />
    </div>

    <div className="about-content">
      <h2>
        About <span>Me</span>
      </h2>

      <h3>MERN Stack Developer</h3>

      <p>
        I am a passionate MERN Stack Developer with hands-on experience
        building responsive and user-friendly web applications using
        MongoDB, Express.js, React.js, and Node.js.
      </p>

      <p>
        I enjoy transforming ideas into real-world digital solutions and
        continuously improving my skills in frontend and backend
        development. My focus is on creating clean, scalable, and
        efficient applications that deliver excellent user experiences.
      </p>

      <p>
        Through personal projects and continuous learning, I have gained
        experience in modern web technologies, REST APIs, state
        management, authentication, and responsive design. I am eager to
        contribute to innovative teams and grow as a full-stack developer.
      </p>

      <a href="#contact" className="about-btn">
        Contact Me
      </a>
    </div>

  </div>
</section>
    )
}