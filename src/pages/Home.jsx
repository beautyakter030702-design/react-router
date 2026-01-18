import { Link } from "react-router-dom";
import { ArrowRight, Github, Linkedin, Twitter, Bell } from "lucide-react";
import "./Home.css";

const Home = () => {
    return (
        <section className="home">
            {/* Status */}
            <div className="status">
                <Bell size={14} />
                <span>Available for new opportunities</span>
            </div>

            {/* Heading */}
            <h1 className="title">
               Crafting modern <br />
                <span>web solutions with impact.</span>
            </h1>

            <p className="description">
                Hello! I’m <strong>Beauty Akter</strong>, a passionate Full-Stack Developer
                who loves turning ideas into scalable, user-friendly, and visually
                engaging web applications using modern technologies like React.
            </p>

            {/* Buttons */}
            <div className="buttons">
                <Link to="/contact" className="btn primary">
                    Explore My Skills <ArrowRight size={18} />
                </Link>

                <Link to="/skills" className="btn outline">
                    View My Work
                </Link>
            </div>

            {/* Social */}
            <div className="social">
                <a href="https://github.com" target="_blank" rel="noreferrer">
                    <Github />
                </a>
                <a href="https://bd.linkedin.com" target="_blank" rel="noreferrer">
                    <Linkedin />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer">
                    <Twitter />
                </a>
            </div>
        </section>
    );
};

export default Home;
