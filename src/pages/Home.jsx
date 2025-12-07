import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchCities } from '../api/weatherApi';
import { useWeather } from '../context/WeatherContext';
import WeatherCard from '../components/WeatherCard';
import '../components/Home.css';

const Home = () => {
    const navigate = useNavigate();
    const { savedCities } = useWeather();
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);

    useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            if (query.trim().length > 2) {
                const cities = await searchCities(query);
                setResults(cities);
            } else {
                setResults([]);
            }
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [query]);

    // Şehir seçildiğinde detay sayfasına git
    const handleCitySelect = (city) => {
        setQuery('');
        setResults([]);
        navigate(`/city/${encodeURIComponent(city.name)}?lat=${city.latitude}&lon=${city.longitude}`);
    };

    return (
        <div className="home-container">
            <div className="search-section">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Şehir ara..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                {results.length > 0 && (
                    <div className="search-results">
                        {results.map((city) => (
                            <div
                                key={city.id}
                                className="search-result-item"
                                onClick={() => handleCitySelect(city)}
                            >
                                {city.name}, {city.country}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <h2 className="section-title">Şehirlerim</h2>
            <div className="cards-grid">
                {savedCities.map((city, index) => (
                    <WeatherCard key={`${city.name}-${index}`} city={city} />
                ))}
            </div>
        </div>
    );
};

export default Home;
