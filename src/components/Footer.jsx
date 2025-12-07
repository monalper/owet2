import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="app-footer">
            <div className="footer-container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <img src="/logo.svg" alt="Logo" className="footer-brand-icon" />
                        <span className="footer-brand-text">Hava Durumu</span>
                    </div>

                    <div className="footer-links">
                        <Link to="/" className="footer-link">Ana Sayfa</Link>
                        <span className="footer-divider">•</span>
                        <a
                            href="https://open-meteo.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-link"
                        >
                            API: Open-Meteo
                        </a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="footer-copyright">
                        © {currentYear} Hava Durumu. Tüm hakları saklıdır.
                    </p>
                    <p className="footer-note">
                        Hava durumu verileri Open-Meteo API tarafından sağlanmaktadır.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
