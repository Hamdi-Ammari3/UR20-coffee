"use client";

import Link from "next/link";
import { FiFacebook,FiMapPin } from "react-icons/fi";
import { BsInstagram } from "react-icons/bs";
import { LuPhone } from "react-icons/lu";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                {/* BRAND */}
                <div className="footer-col">
                    <div className="footer-logo">UR20</div>

                    <p className="footer-text">
                        L'art du café au cœur de la Tunisie. Une expérience sensorielle dans une ambiance feutrée.
                    </p>
                </div>

                {/* CONTACT */}
                <div className="footer-col">
                    <h4 className="footer-title">Contact</h4>

                    <p className="footer-item">
                        <FiMapPin size={14} /> Rue de Palestine, Hammam Sousse - Sousse
                    </p>

                    <p className="footer-item">
                        <LuPhone size={14} /> +216 26 183 738
                    </p>
                </div>

                {/* SOCIAL */}
                <div className="footer-col">
                    <h4 className="footer-title">Suivez-nous</h4>

                    <div className="footer-socials">
                        <a href="#" aria-label="Facebook">
                            <FiFacebook size={20} />
                        </a>
                        <a href="#" aria-label="Instagram">
                            <BsInstagram size={20} />
                        </a>
                    </div>

                    <div className="footer-links">
                        <Link href="/menu">Menu</Link>
                        <Link href="/about">À propos</Link>
                        <Link href="/contact">Contact</Link>
                    </div>
                </div>

            </div>

            {/* BOTTOM */}
            <div className="footer-bottom">
                <div className="footer-bottom-content">
                    <span>
                        © {new Date().getFullYear()} UR20 Coffee Shop — Tous droits réservés
                    </span>

                    <span className="footer-signature">
                        Développé par{" "}
                        <a
                            href="https://www.facebook.com/profile.php?id=61576434665424"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="signature-brand"
                        >
                            SitePro Tunisie
                        </a>
                    </span>
                </div>
            </div>
        </footer>
    );
}