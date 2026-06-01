
import { motion } from "framer-motion";

 import { FaGithub,FaLinkedin } from "react-icons/fa";

export function Home(){
    return(
        
        

    <section className="hero">
      <div className="hero-content">
        <h3>Hello, It's Me</h3>

        <h1>Roshni Lakhani</h1>

        <h2>
          And I'm a <span>React Developer</span>
        </h2>

        <p>
          Passionate Full Stack Web Developer with expertise in
          crafting engaging and responsive web applications.
        </p>
        

        <div className="social-icons">
  <a
    href="https://github.com/RoshniLakhani573"
    target="_blank"
    rel="noopener noreferrer"
  >
    <FaGithub />
  </a>

  <a
    href="https://www.linkedin.com/in/your-linkedin-id"
    target="_blank"
    rel="noopener noreferrer"
  >
    <FaLinkedin />
  </a>
  {/* <div className="social-icons">
  <a href="mailto:yourmail@gmail.com">
    <FaEnvelope />
  </a>
</div> */}

</div>

<div className="buttons">
    <a
    href='./Roshni_Lakhani_Resume.pdf'
    download="Roshni_Lakhani_Resume.pdf"
    className="btn"
    >
    Download CV
    </a>

  <button>Let's Talk</button>
</div>
</div>

      <motion.div
        className="hero-image"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <img src={`${process.env.PUBLIC_URL}/profile.jpg`} alt="profile" />
      </motion.div>
    </section>
  
    )
}