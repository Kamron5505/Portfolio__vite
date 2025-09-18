import React, { useState } from "react";
import "./Contact.css";
import emailIcon from "../../assets/contact.svg";
import phoneIcon from "../../assets/phone.svg";
import locationIcon from "../../assets/location.svg";

const Contact = () => {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [status, setStatus] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("Sending...");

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
                setStatus("✅ Message sent!");
                setForm({ name: "", email: "", message: "" });
            } else {
                setStatus("❌ Error: " + (json.error || "Unknown"));
            }
        } catch (err) {
            setStatus("❌ Connection error: " + err.message);
        }
    };

    return (
        <section id="contact" className="contact">
            <div className="contact__container container">
                <h2 className="contact__title title">Contact</h2>
                <div className="contact__row">
                    {/* Левая часть (контакты) */}
                    <div className="contact__info">
                        <h3 className="contact__subtitle">Get in Touch</h3>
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
                            Toshkent, O'zbekiston
                        </a>
                    </div>

                    {/* Правая часть (форма) */}
                    <form className="contact__form" onSubmit={handleSubmit}>
                        <label className="contact__label" htmlFor="name">Name</label>
                        <input
                            type="text"
                            id="name"
                            className="contact__input"
                            placeholder="Your Name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />

                        <label className="contact__label" htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            className="contact__input"
                            placeholder="Your Email"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />

                        <label className="contact__label" htmlFor="message">Message</label>
                        <textarea
                            id="message"
                            className="contact__input contact__input--textarea"
                            placeholder="Your Message"
                            value={form.message}
                            onChange={handleChange}
                            required
                        ></textarea>

                        <button type="submit" className="contact__button">
                            Send Message
                        </button>
                        {status && <p className="contact__status">{status}</p>}
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
