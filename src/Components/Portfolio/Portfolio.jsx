import React from 'react';
import './Portfolio.css';
import { useTranslation } from 'react-i18next';

import see from './../../assets/see.svg';
import github from './../../assets/github.svg';
import Starbucks from './../../assets/project-1.png';
import Trafalgar from './../../assets/project-2.png';
import burgerLanding from './../../assets/project-3.png';
import Wb from './../../assets/project-4.png';
import Velocity from './../../assets/project-5.png';
import Nft from './../../assets/project-6.png';

export const Portfolio = () => {
    const { t } = useTranslation();

    const projects = [
        {
            img: Starbucks,
            alt: t('portfolio.starbucks'),
            title: 'Starbucks',
            desc: t('portfolio.starbucks'),
            tech: ['HTML', 'CSS', 'Responsive'],
            demo: 'https://starbucks-landing-delta.vercel.app/',
            code: 'https://github.com/Kamron5505/Starbucks-Landing.git'
        },
        {
            img: Trafalgar,
            alt: t('portfolio.trafalgar'),
            title: 'Trafalgar Landing Page',
            desc: t('portfolio.trafalgar'),
            tech: ['HTML', 'CSS', 'Animations'],
            demo: 'https://trafalgar-project-tau.vercel.app/',
            code: 'https://github.com/Kamron5505/Trafalgar-project.git'
        },
        {
            img: burgerLanding,
            alt: t('portfolio.burger'),
            title: 'Burger Landing',
            desc: t('portfolio.burger'),
            tech: ['HTML', 'CSS', 'Responsive'],
            demo: 'https://burger-landing-one.vercel.app/',
            code: 'https://github.com/Kamron5505/Burger__Landing.git'
        },
        {
            img: Wb,
            alt: t('portfolio.bicycle'),
            title: 'Electric Bicycle',
            desc: t('portfolio.bicycle'),
            tech: ['HTML', 'CSS'],
            demo: 'https://bicycle-phi.vercel.app/',
            code: 'https://github.com/Kamron5505/bicycle.git'
        },
        {
            img: Nft,
            alt: t('portfolio.nft'),
            title: 'NFT Marketplace',
            desc: t('portfolio.nft'),
            tech: ['HTML', 'CSS', 'Animations'],
            demo: 'https://nft-marketplace-mu-eosin.vercel.app/',
            code: 'https://github.com/Kamron5505/NftMarketplace.git'
        },
        {
            img: Velocity,
            alt: t('portfolio.velocity'),
            title: 'Velocity',
            desc: t('portfolio.velocity'),
            tech: ['HTML', 'CSS', 'Responsive'],
            demo: 'https://velocity-blush-gamma.vercel.app/',
            code: 'https://github.com/Kamron5505/Velocity.git'
        },
    ];

    return (
        <section id='portfolio' className="portfolio">
            <div className="portfolio__container container">
                <h2 className="portfolio__title title">{t('nav.portfolio')}</h2>
                <div className="portfolio__cards">
                    {projects.map((project, index) => (
                        <div className="portfolio__card" key={index}>
                            <img className="portfolio__image" src={project.img} alt={project.alt} />
                            <div className="portfolio__content">
                                <h4 className="portfolio__card-title">{project.title}</h4>
                                <p className="portfolio__card-desc">{project.desc}</p>
                                <div className="portfolio__technologies">
                                    {project.tech.map((tech, i) => (
                                        <span className="portfolio__tech" key={i}>{tech}</span>
                                    ))}
                                </div>
                                <div className="portfolio__links">
                                    <a href={project.demo} target="_blank" className="portfolio__link" rel="noopener noreferrer">
                                        <img src={see} alt="Demo" className="portfolio__link-icon" />
                                        <span className="portfolio__link-text">{t('viewWork')}</span>
                                    </a>
                                    <a href={project.code} target="_blank" className="portfolio__link portfolio__link--secondary" rel="noopener noreferrer">
                                        <img src={github} alt="GitHub" className="portfolio__link-icon" />
                                        <span className="portfolio__link-text">{t('code')}</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
