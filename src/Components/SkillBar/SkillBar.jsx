import React from 'react';
import './SkillBar.css';

const skills = [
    { name: 'HTML', level: 90 },
    { name: 'CSS', level: 85 },
    { name: 'JavaScript', level: 80 },
    { name: 'React ', level: 60 },
    { name: 'Swiper', level: 85 },
    { name: 'Chart js', level: 85 },
    { name: 'Tailwind CSS', level: 90 },
    { name: 'Aos.js', level: 80 },
];

const SkillBar = () => {
    return (
        <section id='skill' className="skills">
            <div className="container">
                <h2 className="skills__title title">Skills</h2>
                <div className="skills__grid">
                    {skills.map((skill) => (
                        <div className="skills__item" key={skill.name}>
                            <div className="skills__label">
                                <span>{skill.name}</span>
                                <span>{skill.level}%</span>
                            </div>
                            <div className="skills__bar">
                                <div
                                    className="skills__progress"
                                    style={{ width: `${skill.level}%` }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SkillBar;
