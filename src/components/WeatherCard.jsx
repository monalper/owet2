
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getWeather, getIconType } from '../api/weatherApi';
import WeatherIcon from './WeatherIcon';
import './WeatherCard.css';

const WeatherCard = ({ city }) => {
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchWeather = async () => {
            if (city.latitude && city.longitude) {
                setLoading(true);
                const data = await getWeather(city.latitude, city.longitude);
                setWeather(data);
                setLoading(false);
            }
        };

        fetchWeather();
    }, [city]);

    const handleClick = () => {
        // Navigate to detail page
        // Pass city data via state to avoid refetching name/coords if possible, 
        // or just pass IDs. OpenMeteo uses Lat/Lon.
        navigate(`/city/${city.name}?lat=${city.latitude}&lon=${city.longitude}`);
    };

    if (loading) {
        return <div className="weather-card loading">Yükleniyor...</div>;
    }

    if (!weather || !weather.current_weather) {
        return <div className="weather-card error">Veri Yok</div>;
    }

    const { temperature, weathercode } = weather.current_weather;
    const iconType = getIconType(weathercode);

    // Get Mix/Max from daily if available
    const maxTemp = weather.daily?.temperature_2m_max?.[0];
    const minTemp = weather.daily?.temperature_2m_min?.[0];

    return (
        <div className="weather-card" onClick={handleClick}>
            <h3>{city.name}</h3>
            <div className="icon-container">
                <WeatherIcon type={iconType} />
            </div>
            <div className="temp">{Math.round(temperature)}°</div>
            <div className="min-max">
                {maxTemp !== undefined && <span>H: {Math.round(maxTemp)}°</span>}
                {minTemp !== undefined && <span>L: {Math.round(minTemp)}°</span>}
            </div>
        </div>
    );
};

export default WeatherCard;
