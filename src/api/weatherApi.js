
import axios from 'axios';

const GEO_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';
// Use the free forecast API
const WEATHER_API_URL = 'https://api.open-meteo.com/v1/forecast';

export const searchCities = async (query) => {
    try {
        const response = await axios.get(GEO_API_URL, {
            params: {
                name: query,
                count: 5,
                language: 'tr',
                format: 'json'
            }
        });
        return response.data.results || [];
    } catch (error) {
        console.error("Error searching cities:", error);
        return [];
    }
};

export const getWeather = async (lat, lon) => {
    try {
        const response = await axios.get(WEATHER_API_URL, {
            params: {
                latitude: lat,
                longitude: lon,
                current_weather: true,
                daily: 'weathercode,temperature_2m_max,temperature_2m_min',
                timezone: 'auto'
            }
        });
        return response.data;
    } catch (error) {
        console.error("Error fetching weather:", error);
        return null;
    }
};

export const getWeatherDetails = async (lat, lon) => {
    try {
        const response = await axios.get(WEATHER_API_URL, {
            params: {
                latitude: lat,
                longitude: lon,
                current_weather: true,
                hourly: 'temperature_2m,weathercode,precipitation_probability,relative_humidity_2m,apparent_temperature',
                daily: 'weathercode,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max,precipitation_sum,uv_index_max,windspeed_10m_max,winddirection_10m_dominant,apparent_temperature_max,apparent_temperature_min',
                timezone: 'auto'
            }
        });
        return response.data;
    } catch (error) {
        console.error("Error fetching weather details:", error);
        return null;
    }
};

export const getIconType = (wmoCode) => {
    // WMO Weather interpretation codes (WW)
    // 0: Clear sky
    if (wmoCode === 0) return 'sun';
    // 1: Mainly clear
    if (wmoCode === 1) return 'sun';
    // 2: Partly cloudy
    if (wmoCode === 2) return 'sun-cloud';
    // 3: Overcast
    if (wmoCode === 3) return 'wind'; // Use windy cloud for overcast
    // 45, 48: Fog
    if (wmoCode === 45 || wmoCode === 48) return 'wind';
    // 51, 53, 55, 56, 57: Drizzle
    if (wmoCode >= 51 && wmoCode <= 57) return 'rain';
    // 61, 63, 65: Rain
    if (wmoCode >= 61 && wmoCode <= 65) return 'rain';
    // 66, 67: Freezing Rain
    if (wmoCode === 66 || wmoCode === 67) return 'rain';
    // 71, 73, 75: Snow fall
    if (wmoCode >= 71 && wmoCode <= 75) return 'snow';
    // 77: Snow grains
    if (wmoCode === 77) return 'snow';
    // 80, 81, 82: Rain showers
    if (wmoCode >= 80 && wmoCode <= 82) return 'rain';
    // 85, 86: Snow showers
    if (wmoCode === 85 || wmoCode === 86) return 'snow';
    // 95, 96, 99: Thunderstorm
    if (wmoCode >= 95 && wmoCode <= 99) return 'thunder';

    return 'sun'; // Default
};
