import React, { createContext, useState, useEffect } from "react";

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [lang, setLang] = useState(localStorage.getItem("lang") || "en");
    const [t, setT] = useState({});

    useEffect(() => {
        const loadLang = async () => {
            try {
                const res = await fetch(`/locales/${lang}.json`);
                if (!res.ok) {
                    throw new Error(`Не найден файл перевода: ${lang}.json`);
                }
                const data = await res.json();
                setT(data);
            } catch (err) {
                console.error("Ошибка загрузки перевода:", err);
                setT({});
            }
        };

        loadLang();
        localStorage.setItem("lang", lang);
    }, [lang]);

    return (
        <LanguageContext.Provider value={{ lang, setLang, t }}>
            {children}
        </LanguageContext.Provider>
    );
};
