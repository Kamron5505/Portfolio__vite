import React from "react";
import "./Hero.css";
import gitHub from "../../assets/github.svg";
import email from "../../assets/email.svg";
import { useTranslation } from "react-i18next";

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section id="hero" className="hero">
      <div className="container">
        <h1 className="hero__title">{t("name")}</h1>
        <p className="hero__subtitle">{t("profession")}</p>
        <p className="hero__desc">{t("heroText")}</p>

        <div className="hero__link">
          <a href="#portfolio" className="primary__link">
            {t("viewWork")}
          </a>
          <a href="#contact" className="secondary__link">
            {t("getInTouch")}
          </a>
        </div>

        <div className="hero__icon">
          {/* GitHub */}
          <a
            href="https://github.com/Kamron5505"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={gitHub} alt="GitHub" className="icon icon--light" />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="icon icon--dark"
            >
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 
                0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 
                0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 
                1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
              <path d="M9 18c-4.51 2-5-2-7-2"></path>
            </svg>
          </a>

          {/* Email */}
          <a href="mailto:kama58077@gmail.com">
            <img src={email} alt="Email" className="icon icon--light" />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="icon icon--dark"
            >
              <path d="M4 4h16v16H4z" />
              <path d="M4 4l8 8 8-8" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
