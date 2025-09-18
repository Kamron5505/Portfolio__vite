    import React, { useState, useEffect } from 'react';
    import './Header.css';
    import logo from '../../assets/logo.svg';

    const Header = () => {
        const [darkMode, setDarkMode] = useState(
            localStorage.getItem('darkMode') === 'true'
        );

        useEffect(() => {
            if (darkMode) {
                document.body.classList.add("dark");
            } else {
                document.body.classList.remove("dark");
            }
            localStorage.setItem('darkMode', darkMode);
        }, [darkMode]);

        return (
            <header className="header">
                <div className="container">
                    <a href="/" className="logo-link">
                        <img src={logo} alt="Logo" className="logo" />
                        <span className="logo__title">Kamron Fazilov</span>
                    </a>

                    <ul className='header__list'>
                        <li className='header__item'><a className='header__link' href="#hero">Home</a></li>
                        <li className='header__item'><a className='header__link' href="#about">About</a></li>
                        <li className='header__item'><a className='header__link' href="#skill">Skills</a></li>
                        <li className='header__item'><a className='header__link' href="#portfolio">Portfolio</a></li>
                        <li className='header__item'><a className='header__link' href="#contact">Contact</a></li>
                    </ul>

                    <div className="header__end">
                        <select className="language-selector">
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
                            <span className="mode-text">{darkMode ? "Dark" : "Light"}</span>
                        </label>
                    </div>
                </div>
            </header>
        );
    };

    export default Header;
