"use client";

import { useState } from "react";
import { FiMapPin, FiPhone } from "react-icons/fi";
import { LuMail, LuClock } from "react-icons/lu";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  const contacts = [
    {
      icon: <FiMapPin size={20} />,
      title: "Adresse",
      lines: ["Rue de Palestine", "Hammam Sousse - Sousse"],
    },
    {
      icon: <FiPhone size={20} />,
      title: "Téléphone",
      lines: ["+216 26 183 738"],
    },
    {
      icon: <LuMail size={20} />,
      title: "Email",
      lines: ["contact@ur20coffee.tn"],
    },
    {
      icon: <LuClock size={20} />,
      title: "Horaires",
      lines: ["Lun – Dim : 7h00 – 23h00"],
    },
  ];

  return (
    <main className="contact-section">
      <div className="contact-container">

        <p className="contact-subtitle">Nous trouver</p>

        <h1 className="contact-title">
          <span className="gold-text">Contact</span>
        </h1>

        <div className="contact-grid">

          {/* LEFT */}
          <div className="contact-info">
            {contacts.map((c) => (
              <div key={c.title} className="contact-card">
                <div className="contact-icon">{c.icon}</div>
                <div>
                  <h3 className="contact-card-title">{c.title}</h3>
                  {c.lines.map((line) => (
                    <p key={line} className="contact-card-text">{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* FORM */}
          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              setLoading(true);

              const form = e.target;

              const name = form.name.value;
              const date = form.date.value;
              const people = form.people.value;
              const message = form.message.value;

              const phoneNumber = "21626183738";

              const text = `Nouvelle réservation UR20

Nom: ${name}
Date: ${date}
Personnes: ${people}
Message: ${message || "Aucun message"}`;

              const encodedText = encodeURIComponent(text);
              const url = `https://wa.me/${phoneNumber}?text=${encodedText}`;

              // simulate smooth UX delay
              setTimeout(() => {
                window.open(url, "_blank");

                form.reset();       // ✅ clear form
                setLoading(false);  // ✅ stop loading
              }, 800);
            }}
          >
            <h2 className="form-title">Réserver une table</h2>

            <div className="form-group">
              <label>Nom</label>
              <input name="name" required />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Date</label>
                <input name="date" type="date" required />
              </div>

              <div className="form-group">
                <label>Personnes</label>
                <input name="people" type="number" min={1} defaultValue={2} required />
              </div>
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea name="message" rows={3}></textarea>
            </div>

            <button
              type="submit"
              className={`btn-gold form-btn ${loading ? "loading" : ""}`}
              disabled={loading}
            >
              {loading ? "Envoi..." : "Envoyer"}
            </button>
          </form>

        </div>
      </div>
    </main>
  );
}