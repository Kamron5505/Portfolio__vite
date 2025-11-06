import React, { useState, useEffect } from "react";
import "./Header.css";
import logo from "../../assets/logo.svg";
import { useTranslation } from "react-i18next";

const Header = () => {
    const [darkMode, setDarkMode] = useState(
        localStorage.getItem("darkMode") === "true"
    );
    const { t, i18n } = useTranslation();

    useEffect(() => {
        if (darkMode) {
            document.body.classList.add("dark");
        } else {
            document.body.classList.remove("dark");
        }
        localStorage.setItem("darkMode", darkMode);
    }, [darkMode]);

    // сохраняем выбранный язык в localStorage
    useEffect(() => {
        const savedLang = localStorage.getItem("language");
        if (savedLang) {
            i18n.changeLanguage(savedLang);
        }
    }, [i18n]);

    const handleLanguageChange = (e) => {
        const lang = e.target.value;
        i18n.changeLanguage(lang);
        localStorage.setItem("language", lang);
    };

    return (
        <header className="header">
            <div className="container">
                <a href="/" className="logo-link">
                    <img src={logo} alt={t("logo")} className="logo" />
                    <span className="logo__title">{t("name")}</span>
                </a>

                <ul className="header__list">
                    <li className="header__item">
                        <a className="header__link" href="#hero">
                            {t("nav.home")}
                        </a>
                    </li>
                    <li className="header__item">
                        <a className="header__link" href="#about">
                            {t("nav.about")}
                        </a>
                    </li>
                    <li className="header__item">
                        <a className="header__link" href="#skill">
                            {t("nav.skills")}
                        </a>
                    </li>
                    <li className="header__item">
                        <a className="header__link" href="#portfolio">
                            {t("nav.portfolio")}
                        </a>
                    </li>
                    <li className="header__item">
                        <a className="header__link" href="#contact">
                            {t("nav.contact")}
                        </a>
                    </li>
                </ul>

                <div className="header__end">
                    <select
                        className="language-selector"
                        onChange={handleLanguageChange}
                        defaultValue={i18n.language}
                    >
                        <option value="en">EN</option>
                        <option value="uz">UZ</option>
                        <option value="ru">RU</option>
                    </select>

                    <label className="toggle">
                        <input
                            type="checkbox"
                            checked={darkMode}
                            onChange={() => setDarkMode(!darkMode)}
                        />
                        <span className="slider"></span>
                        <span className="mode-text">
                            {darkMode ? t("theme") : t("light") || "Light"}
                        </span>
                    </label>
                </div>
            </div>
        </header>
    );
};

export default Header;
