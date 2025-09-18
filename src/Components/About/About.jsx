import React from "react";
import "./About.css";
import hero from "./../../assets/hero.png";

const About = () => {
    return (
        <section  className="about" id="about">
            <div className="container about__container">
                <h2 className="about__title title">About Me</h2>

                <div className="about__inner">
                    <img src={hero} alt="My portrait" className="about__img" />

                    <div className="about__content">
                        <p className="about__text">
                            Hi! My name is <strong>Kamron</strong>, I’m a passionate{" "}
                            <strong>front-end developer</strong> and student from Tashkent. I
                            specialize in building modern and adaptive websites using{" "}
                            <strong>HTML, CSS, Javascript Tailwind, and React</strong>.
                        </p>

                        <p className="about__desc">
                            I enjoy turning ideas into clean and functional interfaces.
                            Constantly learning new technologies, I strive to improve my code
                            quality and deliver professional results. My goal is to grow as a
                            developer and create projects that bring real value to people.
                        </p>

                        <div className="about__stats">
                            <div className="about__stat">
                                <span className="about__stat-number">1+</span>
                                <p className="about__stat-text">Years Experience</p>
                            </div>

                            <div className="about__stat">
                                <span className="about__stat-number">15+</span>
                                <p className="about__stat-text">Projects Completed</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
