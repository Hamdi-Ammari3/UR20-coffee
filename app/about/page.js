import Image from "next/image";

import founder from '../../public/founder.jpg'
import coffee3 from '../../public/coffee3.jpg'

export default function AboutPage() {
  return (
    <main className="about-section">
      <div className="about-container">

        {/* HEADER */}
        <p className="about-subtitle">Notre maison</p>

        <h1 className="about-title">
          À propos de <span className="gold-text">UR20</span>
        </h1>

        {/* IMAGE */}
        <Image
          src={coffee3}
          alt="Grains de café UR20"
          width={1200}
          height={900}
          className="about-image"
        />

        {/* TEXT */}
        <div className="about-text">
          <p>
            Fondé en 2025 au cœur de Sousse, <strong>UR20 Coffee Shop</strong> est né d'un rêve : créer un lieu où le café devient art, où chaque tasse raconte une histoire.
          </p>
          <p>
            Nous travaillons exclusivement avec des grains d'origine, sélectionnés auprès de petits producteurs en Éthiopie, au Brésil et en Colombie.
          </p>
          <p>
            UR20 est un espace noir et or, chaleureux et intime — où l'on prend le temps.
          </p>

          <p className="about-quote">
            « Le café n'est pas une boisson. C'est un rituel. »
          </p>
        </div>

        {/* STATS */}
        <div className="about-stats">
          {[
            { v: "2025", l: "Année de fondation" },
            { v: "12+", l: "Origines de café" },
            { v: "100%", l: "Torréfaction maison" },
          ].map((s) => (
            <div key={s.l} className="about-stat">
              <div className="about-stat-value">{s.v}</div>
              <div className="about-stat-label">{s.l}</div>
            </div>
          ))}
        </div>

        {/* FOUNDER */}
        <section className="founder-section">
          <p className="about-subtitle">Le fondateur</p>

          <h2 className="founder-title">
            Rencontrez <span className="gold-text">Amin Akid</span>
          </h2>

          <div className="founder-grid">

            {/* IMAGE */}
            <div className="founder-image-block">
              <div className="founder-glow"></div>

              <Image
                src={founder}
                alt="Fondateur UR20"
                width={1024}
                height={1024}
                className="founder-image"
              />

              <div className="founder-info">
                <p className="founder-name">Amin Akid</p>
                <p className="founder-role">
                  Fondateur
                </p>
              </div>
            </div>

            {/* TEXT */}
            <div className="founder-text">
              <p>
                Né à Sousse, Amin développe très tôt une passion pour le café.
              </p>
              <p>
                Après des années de voyages, il revient avec une vision : créer un café d’exception en Tunisie.
              </p>
              <p>
                En 2025, il lance UR20 avec une attention extrême aux détails.
              </p>

              <p className="founder-quote">
                « Chaque tasse est une lettre d'amour à mon pays. »
              </p>
            </div>

          </div>
        </section>

      </div>
    </main>
  );
}