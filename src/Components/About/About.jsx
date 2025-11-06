import React from "react";
import "./About.css";
import hero from "./../../assets/hero.png";
import { useTranslation } from "react-i18next";

const About = () => {
    const { t } = useTranslation();

    return (
        <section className="about" id="about">
            <div className="container about__container">
                <h2 className="about__title title">{t("aboutMe.title")}</h2>

                <div className="about__inner">
                    <img
                        src={hero}
                        alt={t("aboutMe.title")}
                        className="about__img"
                    />

                    <div className="about__content">
                        <p className="about__text">{t("aboutMe.text")}</p>

                        <p className="about__desc">
                            {t("aboutMe.desc", {
                                defaultValue:
                                    "I enjoy turning ideas into clean and functional interfaces. Constantly learning new technologies, I strive to improve my code quality and deliver professional results. My goal is to grow as a developer and create projects that bring real value to people."
                            })}
                        </p>

                        <div className="about__stats">
                            <div className="about__stat">
                                <span className="about__stat-number">1+</span>
                                <p className="about__stat-text">{t("experience")}</p>
                            </div>

                            <div className="about__stat">
                                <span className="about__stat-number">15+</span>
                                <p className="about__stat-text">{t("projects")}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
