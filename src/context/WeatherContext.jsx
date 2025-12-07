import React, { createContext, useContext, useState, useEffect } from 'react';

const WeatherContext = createContext();

const DEFAULT_CITIES = [
    { name: 'Istanbul', latitude: 41.0082, longitude: 28.9784 },
    { name: 'Ankara', latitude: 39.9199, longitude: 32.8543 },
    { name: 'Izmir', latitude: 38.4189, longitude: 27.1287 },
];

export const WeatherProvider = ({ children }) => {
    const [weatherInfo, setWeatherInfo] = useState(null);
    const [savedCities, setSavedCities] = useState(() => {
        const saved = localStorage.getItem('weatherCities');
        return saved ? JSON.parse(saved) : DEFAULT_CITIES;
    });

    // LocalStorage senkronizasyonu
    useEffect(() => {
        localStorage.setItem('weatherCities', JSON.stringify(savedCities));
    }, [savedCities]);

    const setDetailPageInfo = (cityName, temperature) => {
        setWeatherInfo({ cityName, temperature });
    };

    const clearDetailPageInfo = () => {
        setWeatherInfo(null);
    };

    // Şehir kaydedilmiş mi kontrol et
    const isCitySaved = (cityName) => {
        return savedCities.some(c => c.name === cityName);
    };

    // Şehir ekle
    const addCity = (city) => {
        if (!isCitySaved(city.name)) {
            setSavedCities(prev => [...prev, {
                name: city.name,
                latitude: city.latitude,
                longitude: city.longitude,
                country: city.country
            }]);
        }
    };

    // Şehir kaldır
    const removeCity = (cityName) => {
        setSavedCities(prev => prev.filter(c => c.name !== cityName));
    };

    return (
        <WeatherContext.Provider value={{
            weatherInfo,
            setDetailPageInfo,
            clearDetailPageInfo,
            savedCities,
            addCity,
            removeCity,
            isCitySaved
        }}>
            {children}
        </WeatherContext.Provider>
    );
};

export const useWeather = () => {
    const context = useContext(WeatherContext);
    if (!context) {
        throw new Error('useWeather must be used within a WeatherProvider');
    }
    return context;
};
