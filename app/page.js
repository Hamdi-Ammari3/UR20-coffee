"use client";

import Link from "next/link";
import Image from "next/image";
import { FiCoffee,FiAward } from "react-icons/fi";
import { LuLeaf } from "react-icons/lu";

import coffee1 from '../public/coffee1.jpg'
import coffee2 from '../public/coffee2.jpg'
import coffee3 from '../public/coffee3.jpg'

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero-section">
        <Image
          src={coffee1}
          alt="Tasse de café UR20 avec vapeur dorée"
          fill
          priority
          className="hero-image"
        />

        <div className="hero-overlay" />

        <div className="hero-container">
          <div className="hero-grid">
            <div>
              <p className="hero-subtitle">
                Tunisie · Depuis 2025
              </p>

              <h1 className="hero-title">
                L'art du café,
                <br />
                <span className="gold-text">version UR20.</span>
              </h1>

              <p className="hero-description">
                Une sélection rare de grains, torréfiés avec passion, servis dans une ambiance feutrée et lumineuse — au cœur de la Tunisie.
              </p>

              <div className="hero-buttons">
                <Link href="/menu" className="btn-gold">
                  Voir le menu
                </Link>

                <Link href="/contact" className="btn-outline">
                  Nous trouver
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="values-section">
        <div className="values-container">
          <div className="values-grid">
            {[
              {
                icon: <FiCoffee size={32} />,
                title: "Grains d'exception",
                text: "Origines uniques sélectionnées à la main pour une tasse inoubliable.",
              },
              {
                icon: <LuLeaf size={32} />,
                title: "Torréfaction artisanale",
                text: "Chaque lot est torréfié sur place pour révéler son caractère.",
              },
              {
                icon: <FiAward size={32} />,
                title: "Service signature",
                text: "Une équipe de baristas passionnés à votre service.",
              },
            ].map((item) => (
              <div key={item.title} className="value-card">
                <div className="icon">{item.icon}</div>
                <h3 className="value-title">{item.title}</h3>
                <p className="value-text">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Histoire */}
      <section className="history-section">
        <div className="history-container">
          <div className="history-grid">

            <Image
              src={coffee3}
              alt="Intérieur élégant du UR20 Coffee Shop"
              width={1200}
              height={900}
              className="history-image"
              loading="lazy"
            />

            <div>
              <p className="history-subtitle">Notre histoire</p>

              <h2 className="history-title">
                Un lieu où le <span className="gold-text">temps ralentit</span>.
              </h2>

              <p className="history-text">
                UR20 est né d'une obsession : offrir aux Tunisiens une expérience café à la hauteur des plus grandes capitales du monde — sans renier nos racines.
              </p>

              <p className="history-text">
                Du grain à la tasse, chaque détail est pensé pour vous transporter. Une parenthèse dorée, dans la chaleur de Tunis.
              </p>

              <Link href="/about" className="history-link">
                En savoir plus →
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-container">
          <div className="cta-box">
            <Image
              src={coffee2}
              alt=""
              fill
              className="cta-bg"
              loading="lazy"
            />

            <div className="cta-content">
              <h2 className="cta-title">
                Venez vivre l'
                <span className="gold-text">expérience UR20</span>.
              </h2>

              <p className="cta-text">
                Ouvert tous les jours de 7h à 23h. Réservez votre table ou passez simplement nous voir.
              </p>

              <Link href="/contact" className="btn-gold cta-btn">
                Réserver une table
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}