import React, { useState } from "react";
import "./Contact.css";
import { useTranslation } from "react-i18next";
import emailIcon from "../../assets/contact.svg";
import phoneIcon from "../../assets/phone.svg";
import locationIcon from "../../assets/location.svg";

const Contact = () => {
    const { t } = useTranslation();

    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [status, setStatus] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus(t("contact.sending"));

        try {
            const res = await fetch("http://localhost:5000/send-message", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            const contentType = res.headers.get("content-type");
            if (!contentType || !contentType.includes("application/json")) {
                throw new Error("Server did not return JSON");
            }

            const json = await res.json();
            if (json.success) {
                setStatus(t("contact.success"));
                setForm({ name: "", email: "", message: "" });
            } else {
                setStatus(t("contact.error") + (json.error || t("contact.unknown")));
            }
        } catch (err) {
            setStatus(t("contact.connectionError") + err.message);
        }
    };

    return (
        <section id="contact" className="contact">
            <div className="contact__container container">
                <h2 className="contact__title title">{t("contact.title")}</h2>
                <div className="contact__row">
                    {/* Левая часть (контакты) */}
                    <div className="contact__info">
                        <h3 className="contact__subtitle">{t("contact.subtitle")}</h3>
                        <a href="mailto:kama58077@gmail.com" className="contact__link">
                            <img src={emailIcon} alt="Email" className="contact__icon" />
                            kama58077@gmail.com
                        </a>
                        <a href="tel:+998970900550" className="contact__link">
                            <img src={phoneIcon} alt="Phone" className="contact__icon" />
                            +998 97 090 05 50
                        </a>
                        <a href="#" className="contact__link">
                            <img src={locationIcon} alt="Location" className="contact__icon" />
                            {t("contact.location")}
                        </a>
                    </div>

                    {/* Правая часть (форма) */}
                    <form className="contact__form" onSubmit={handleSubmit}>
                        <label className="contact__label" htmlFor="name">{t("contact.name")}</label>
                        <input
                            type="text"
                            id="name"
                            className="contact__input"
                            placeholder={t("contact.namePlaceholder")}
                            value={form.name}
                            onChange={handleChange}
                            required
                        />

                        <label className="contact__label" htmlFor="email">{t("contact.email")}</label>
                        <input
                            type="email"
                            id="email"
                            className="contact__input"
                            placeholder={t("contact.emailPlaceholder")}
                            value={form.email}
                            onChange={handleChange}
                            required
                        />

                        <label className="contact__label" htmlFor="message">{t("contact.message")}</label>
                        <textarea
                            id="message"
                            className="contact__input contact__input--textarea"
                            placeholder={t("contact.messagePlaceholder")}
                            value={form.message}
                            onChange={handleChange}
                            required
                        ></textarea>

                        <button type="submit" className="contact__button">
                            {t("contact.send")}
                        </button>
                        {status && <p className="contact__status">{status}</p>}
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
