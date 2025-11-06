import React from 'react';
import './SkillBar.css';
import { useTranslation } from 'react-i18next';

const SkillBar = () => {
    const { t } = useTranslation();

    const skills = [
        { name: t('skills.html'), level: 90 },
        { name: t('skills.css'), level: 85 },
        { name: t('skills.js'), level: 80 },
        { name: t('skills.react'), level: 60 },
        { name: t('skills.swiper'), level: 85 },
        { name: t('skills.chart'), level: 85 },
        { name: t('skills.tailwind'), level: 90 },
        { name: t('skills.aos'), level: 80 },
    ];

    return (
        <section id='skill' className="skills">
            <div className="container">
                <h2 className="skills__title title">{t('nav.skills')}</h2>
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
