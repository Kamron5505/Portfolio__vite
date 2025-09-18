import React from 'react'
import "./Portfolio.css"
import see from './../../assets/see.svg';
import github from './../../assets/github.svg';
import Satrbucks from './../../assets/project-1.png';
import Trafalgar from './../../assets/project-2.png';
import burgerLanding from './../../assets/project-3.png';
import Wb from './../../assets/project-4.png';
import Velocity from './../../assets/project-5.png';
import Nft from './../../assets/project-6.png';
export const Portfolio = () => {
    return (
        <>
            <section id='portfolio' className="portfolio">
                <div className="portfolio__container container">
                    <h2 className="portfolio__title title">Portfolio</h2>
                    <div className="portfolio__cards">
                        <div className="portfolio__card ">
                            <img className="portfolio__image" src={Satrbucks} alt="Starbucks Project" />
                            <div className="portfolio__content ">
                                <h4 className="portfolio__card-title">Starbucks</h4>
                                <p class="portfolio__card-desc">
                                    Responsive Starbucks landing page built with <b>HTML, CSS</b> featuring modern design and smooth animations.
                                </p>
                                <div className="portfolio__technologies">
                                    <span className="portfolio__tech">Html</span>
                                    <span className="portfolio__tech">CSS</span>
                                    <span className="portfolio__tech">Responsive</span>
                                </div>
                                <div className="portfolio__links">
                                    <a href="https://starbucks-landing-delta.vercel.app/" target="_blank" className="portfolio__link">
                                        <img src={see} alt="Demo" className="portfolio__link-icon" />
                                        <span className="portfolio__link-text">Demo</span>
                                    </a>
                                    <a href="https://github.com/Kamron5505/Starbucks-Landing.git" target="_blank" className="portfolio__link portfolio__link--secondary">
                                        <img src={github} alt="GitHub" className="portfolio__link-icon" />
                                        <span className="portfolio__link-text">Code</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="portfolio__card">
                            <img className="portfolio__image" src={Trafalgar} alt="Trafalgar Project" />
                            <div className="portfolio__content">
                                <h4 className="portfolio__card-title">Trafalgar Landing Page</h4>
                                <p className="portfolio__card-desc">
                                    Healthcare website built with <b>HTML</b>, <b>CSS</b>, and <b>AOS</b>. Features services, consultations, pharmacies, emergency care, and tracking
                                </p>

                                <div className="portfolio__technologies">
                                    <span className="portfolio__tech">HTML</span>
                                    <span className="portfolio__tech">CSS</span>
                                    <span className="portfolio__tech">Animations</span>
                                </div>
                                <div className="portfolio__links">
                                    <a href="https://trafalgar-project-tau.vercel.app/" target="_blank" className="portfolio__link">
                                        <img src={see} alt="Demo" className="portfolio__link-icon" />
                                        <span className="portfolio__link-text">Demo</span>
                                    </a>
                                    <a href="https://github.com/Kamron5505/Trafalgar-project.git" target="_blank" className="portfolio__link portfolio__link--secondary">
                                        <img src={github} alt="GitHub" className="portfolio__link-icon" />
                                        <span className="portfolio__link-text">Code</span>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="portfolio__card">
                            <img className="portfolio__image" src={burgerLanding} alt="Burger Landing Project" />
                            <div className="portfolio__content">
                                <h4 className="portfolio__card-title">Burger Landing</h4>
                                <p className="portfolio__card-desc">
                                    Adaptive burger landing page built with <b>HTML</b> and <b>CSS</b>. Includes modern layout, responsive design and smooth hover effects.
                                </p>
                                <div className="portfolio__technologies">
                                    <span className="portfolio__tech">HTML</span>
                                    <span className="portfolio__tech">CSS</span>
                                    <span className="portfolio__tech">Responsive</span>
                                </div>
                                <div className="portfolio__links">
                                    <a href="https://burger-landing-one.vercel.app/" target="_blank" className="portfolio__link">
                                        <img src={see} alt="Demo" className="portfolio__link-icon" />
                                        <span className="portfolio__link-text">Demo</span>
                                    </a>
                                    <a href="https://github.com/Kamron5505/Burger__Landing.git" target="_blank" className="portfolio__link portfolio__link--secondary">
                                        <img src={github} alt="GitHub" className="portfolio__link-icon" />
                                        <span className="portfolio__link-text">Code</span>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="portfolio__card">
                            <img className="portfolio__image" src={Wb} alt="Electric Bicycle Project" />
                            <div className="portfolio__content">
                                <h4 className="portfolio__card-title">Electric Bicycle</h4>
                                <p className="portfolio__card-desc">
                                    Modern electric bicycle landing page built with <b>HTML</b> and <b>CSS</b>.
                                    Features clean design, responsive layout and smooth hover effects to showcase eco-friendly bikes.
                                </p>
                                <div className="portfolio__technologies">
                                    <span className="portfolio__tech">HTML</span>
                                    <span className="portfolio__tech">CSS</span>
                                </div>
                                <div className="portfolio__links">
                                    <a href="https://bicycle-phi.vercel.app/" target="_blank" className="portfolio__link">
                                        <img src={see} alt="Demo" className="portfolio__link-icon" />
                                        <span className="portfolio__link-text">Demo</span>
                                    </a>
                                    <a href="https://github.com/Kamron5505/bicycle.git" target="_blank" className="portfolio__link portfolio__link--secondary">
                                        <img src={github} alt="GitHub" className="portfolio__link-icon" />
                                        <span className="portfolio__link-text">Code</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="portfolio__card">
                            <img className="portfolio__image" src={Nft} alt="NFT Marketplace Project" />
                            <div className="portfolio__content">
                                <h4 className="portfolio__card-title">NFT Marketplace</h4>
                                <p className="portfolio__card-desc">
                                    <b>NFT Marketplace</b> website built with <b>HTML</b> and <b>CSS</b>.
                                    Includes clean layout, smooth animations and stylish hover effects for an engaging user experience.
                                </p>
                                <div className="portfolio__technologies">
                                    <span className="portfolio__tech">HTML</span>
                                    <span className="portfolio__tech">CSS</span>
                                    <span className="portfolio__tech">Animations</span>
                                </div>
                                <div className="portfolio__links">
                                    <a href="https://nft-marketplace-mu-eosin.vercel.app/" target="_blank" className="portfolio__link">
                                        <img src={see} alt="Demo" className="portfolio__link-icon" />
                                        <span className="portfolio__link-text">Demo</span>
                                    </a>
                                    <a href="https://github.com/Kamron5505/NftMarketplace.git" target="_blank" className="portfolio__link portfolio__link--secondary">
                                        <img src={github} alt="GitHub" className="portfolio__link-icon" />
                                        <span className="portfolio__link-text">Code</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="portfolio__card">
                            <img className="portfolio__image" src={Velocity} alt="Velocity Project" />
                            <div className="portfolio__content">
                                <h4 className="portfolio__card-title">Velocity</h4>
                                <p className="portfolio__card-desc">
                                    Adaptive <b>Velocity</b> landing page built with <b>HTML</b> and <b>CSS</b>.
                                    Includes modern responsive design, smooth hover effects and clean layout for a fast and stylish experience.
                                </p>
                                <div className="portfolio__technologies">
                                    <span className="portfolio__tech">HTML</span>
                                    <span className="portfolio__tech">CSS</span>
                                    <span className="portfolio__tech">Responsive</span>
                                </div>
                                <div className="portfolio__links">
                                    <a href="https://velocity-blush-gamma.vercel.app/" target="_blank" className="portfolio__link">
                                        <img src={see} alt="Demo" className="portfolio__link-icon" />
                                        <span className="portfolio__link-text">Demo</span>
                                    </a>
                                    <a href="https://github.com/Kamron5505/Velocity.git" target="_blank" className="portfolio__link portfolio__link--secondary">
                                        <img src={github} alt="GitHub" className="portfolio__link-icon" />
                                        <span className="portfolio__link-text">Code</span>
                                    </a>
                                </div>
                            </div>
                        </div>




                    </div>
                </div>
            </section>

        </>
    )
}
