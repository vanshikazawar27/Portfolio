import React from 'react';
import '../../pages/About/AboutPage.css'


import cv from '../../cv/cv.pdf';

/* Multi idioma */


const About = () => (
    <section className="sobre-mi" id="sobre-mi">
        <h2 className="heading">
            About me
        </h2>

        <div className="row container">
            <div className="columns" data-aos="fade-right" data-aos-delay="300">
                <h3>
                    who I am
                </h3>
                <p>
                    I'm Vanshika Zawar, a 3rd-year B.Tech Computer Science Engineering student, Full Stack Developer, and Co-Founder of The Code Vibes, a developer community focused on learning, collaboration, and innovation.                </p>

                <p>
                    I'm passionate about building meaningful digital experiences and transforming ideas into functional, scalable, and user-focused applications. With hands-on experience in React.js, Next.js, Node.js, Express.js, and MongoDB, I enjoy working across the full development stack to create modern web applications that combine thoughtful design with reliable functionality.               </p>
                <p>
                    As Co-Founder of The Code Vibes, I actively contribute to building a growing developer ecosystem by encouraging collaboration, organizing technical initiatives, and creating opportunities for developers to learn, connect, and grow together.                </p>
                <p>
                    Beyond development and community building, I'm interested in AI-powered solutions, system design, and software engineering best practices. I enjoy solving challenging problems, exploring emerging technologies, and continuously improving my skills through practical projects and collaboration.                </p>
                <p>
                    I believe great technology is not just about writing code — it's about solving real-world problems, empowering people, and creating experiences that make a difference.   </p>

                <div className="mas-info">
                    
                    <a href={cv} target="_blank" rel="noopener noreferrer" download="cv.pdf" className="btn-codigo  buttonDownload">
                         Download CV
                     </a>
                </div>
            </div>


        </div>
    </section>
);

export default React.memo(About);
