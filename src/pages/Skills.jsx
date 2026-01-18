import { Layout, Database, Terminal, LaptopMinimal } from "lucide-react";
import "./Skills.css";

const Skills = () => {
    const skillsets = [
        { title: "Building Interfaces", icon: <Layout size={32} />, tech: "React, Tailwind, Next.js" },
        { title: "Server & APIs", icon: <Database size={32} />, tech: "Node.js, Express, MongoDB" },
        { title: "Dev Workflow", icon: <Terminal size={32} />, tech: "Git, Docker, VS Code" },
        { title: "Design Thinking", icon: <LaptopMinimal size={32} />, tech: "Figma, Prototyping, UX" },
    ];


  
    return (
        <section className="skills">
            <h2 className="skills-title">What I Work With</h2>

            <div className="skills-grid">
                {skillsets.map((s, i) => (
                    <div key={i} className="skill-card">
                        <div className="skill-icon">{s.icon}</div>
                        <h3>{s.title}</h3>
                        <p>{s.tech}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
