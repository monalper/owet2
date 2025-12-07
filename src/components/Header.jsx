import React, { useState, useEffect } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { useWeather } from '../context/WeatherContext';
import { FaBars, FaTimes, FaBookmark, FaRegBookmark } from 'react-icons/fa';
import './Header.css';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();
    const [searchParams] = useSearchParams();
    const { weatherInfo, isCitySaved, addCity, removeCity } = useWeather();

    // Detay sayfasında mıyız kontrol et
    const isDetailPage = location.pathname.startsWith('/city/');

    // Şehir adını URL'den al
    const cityName = isDetailPage ? decodeURIComponent(location.pathname.split('/city/')[1]) : null;
    const lat = searchParams.get('lat');
    const lon = searchParams.get('lon');

    // Şehir kaydedilmiş mi?
    const isBookmarked = cityName ? isCitySaved(cityName) : false;

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Sayfa değiştiğinde menüyü kapat
    useEffect(() => {
        setMenuOpen(false);
    }, [location]);

    // Menü açıkken scroll'u engelle
    useEffect(() => {
        if (menuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [menuOpen]);

    // Detay sayfasında ve scroll yapıldıysa şehir/derece göster
    const showWeatherInfo = isDetailPage && scrolled && weatherInfo;

    const getBrandText = () => {
        if (showWeatherInfo) {
            return `${weatherInfo.cityName} ${Math.round(weatherInfo.temperature)}°`;
        }
        return 'Hava Durumu';
    };

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    // Bookmark tıklama
    const handleBookmarkClick = () => {
        if (!cityName || !lat || !lon) return;

        if (isBookmarked) {
            removeCity(cityName);
        } else {
            addCity({
                name: cityName,
                latitude: parseFloat(lat),
                longitude: parseFloat(lon)
            });
        }
    };

    return (
        <>
            <header className={`app-header ${scrolled ? 'scrolled' : ''}`}>
                <div className="header-container">
                    <Link to="/" className="header-brand">
                        <img src="/logo.svg" alt="Logo" className="brand-logo" />
                        <span className={`brand-text ${showWeatherInfo ? 'weather-info' : ''}`}>
                            {getBrandText()}
                        </span>
                    </Link>

                    <div className="header-right">
                        {/* Desktop Navigation */}
                        <nav className="header-nav desktop-nav">
                            <Link
                                to="/"
                                className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
                            >
                                Ana Sayfa
                            </Link>
                        </nav>

                        {/* Bookmark Button - Only on detail page */}
                        {isDetailPage && (
                            <button
                                className={`header-icon-btn ${isBookmarked ? 'bookmarked' : ''}`}
                                onClick={handleBookmarkClick}
                                title={isBookmarked ? 'Favorilerden kaldır' : 'Favorilere ekle'}
                            >
                                {isBookmarked ? <FaBookmark /> : <FaRegBookmark />}
                            </button>
                        )}

                        {/* Mobile Hamburger Button */}
                        <button className="header-icon-btn hamburger-btn" onClick={toggleMenu} aria-label="Menu">
                            {menuOpen ? <FaTimes /> : <FaBars />}
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            <div className={`mobile-menu-overlay ${menuOpen ? 'open' : ''}`} onClick={toggleMenu}></div>

            {/* Mobile Menu */}
            <nav className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
                <Link
                    to="/"
                    className={`mobile-nav-link ${location.pathname === '/' ? 'active' : ''}`}
                >
                    Ana Sayfa
                </Link>
            </nav>
        </>
    );
};

export default Header;
