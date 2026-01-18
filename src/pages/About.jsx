import { Download, Award } from "lucide-react";
import "./About.css";

const About = () => {
    return (
        <section className="about">
            <div className="about-container">

                {/* Left Side */}
                <div className="about-text">
                    <h2>About Me</h2>

                    <p>
                        I am a passionate <span>Junior Web Developer</span> based in your city.
                        I specialize in building modern, high-performance web applications
                        with clean and user-friendly interfaces.
                    </p>

                    {/* Experience Card */}
                    <div className="experience-card">
                        <div className="icon">
                            <Award size={30} />
                        </div>
                        <div>
                            <h4>Experience</h4>
                            <p>
                                2+ years of hands-on development experience.
                                Building modern web applications since 2023.
                            </p>
                        </div>
                    </div>

                    {/* Button */}
                    <button className="cv-btn">
                        <Download size={18} /> Get My CV
                    </button>
                </div>

                {/* Right Side */}
                <div className="about-stats">
                    <div className="stat-card">
                        <h3>00+</h3>
                        <p>Completed Projects</p>
                    </div>

                    <div className="stat-card highlight">
                        <h3>00+</h3>
                        <p>Satisfied Clients</p>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default About;
