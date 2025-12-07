import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { getWeatherDetails, getIconType } from '../api/weatherApi';
import { useWeather } from '../context/WeatherContext';
import WeatherIcon from '../components/WeatherIcon';
import HourlyForecast from '../components/HourlyForecast';
import { IoArrowBack, IoRainy, IoChevronDown, IoSunny, IoWater, IoSpeedometer } from 'react-icons/io5';
import { WiSunrise, WiSunset, WiStrongWind, WiHumidity } from 'react-icons/wi';
import '../components/CityDetail.css';

const CityDetail = () => {
    const { cityName } = useParams();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { setDetailPageInfo, clearDetailPageInfo } = useWeather();
    const lat = searchParams.get('lat');
    const lon = searchParams.get('lon');

    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [expandedDay, setExpandedDay] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            if (lat && lon) {
                setLoading(true);
                const data = await getWeatherDetails(lat, lon);
                setWeatherData(data);
                setLoading(false);
            }
        };
        fetchData();
    }, [lat, lon]);

    // Sayfa yüklendiğinde context'e bilgi ekle, ayrıldığında temizle
    useEffect(() => {
        if (weatherData && cityName) {
            setDetailPageInfo(cityName, weatherData.current_weather.temperature);
        }

        return () => {
            clearDetailPageInfo();
        };
    }, [weatherData, cityName, setDetailPageInfo, clearDetailPageInfo]);

    if (loading) return <div className="detail-container">Yükleniyor...</div>;
    if (!weatherData) return <div className="detail-container">Veri alınamadı</div>;

    const { current_weather, daily, hourly } = weatherData;
    const currentIcon = getIconType(current_weather.weathercode);

    // Process hourly data - get next 24 hours
    const now = new Date();
    const currentHourIndex = hourly.time.findIndex(t => new Date(t) >= now);
    const startIndex = currentHourIndex >= 0 ? currentHourIndex : 0;

    // Get current hour precipitation
    const currentPrecipitation = hourly.precipitation_probability?.[startIndex] || 0;

    const hourlyChartData = hourly.time.slice(startIndex, startIndex + 24).map((time, i) => {
        const idx = startIndex + i;
        return {
            time: time,
            temperature: hourly.temperature_2m[idx],
            precipitation: hourly.precipitation_probability?.[idx] || 0,
            humidity: hourly.relative_humidity_2m?.[idx] || 0,
            apparentTemp: hourly.apparent_temperature?.[idx] || hourly.temperature_2m[idx],
            weathercode: hourly.weathercode[idx]
        };
    });

    // Process daily data with extended info
    const dailyForecast = daily.time.map((time, index) => {
        return {
            date: new Date(time),
            weathercode: daily.weathercode[index],
            maxTemp: daily.temperature_2m_max[index],
            minTemp: daily.temperature_2m_min[index],
            precipProb: daily.precipitation_probability_max?.[index] || 0,
            precipSum: daily.precipitation_sum?.[index] || 0,
            uvIndex: daily.uv_index_max?.[index] || 0,
            windSpeed: daily.windspeed_10m_max?.[index] || 0,
            windDirection: daily.winddirection_10m_dominant?.[index] || 0,
            apparentMax: daily.apparent_temperature_max?.[index] || daily.temperature_2m_max[index],
            apparentMin: daily.apparent_temperature_min?.[index] || daily.temperature_2m_min[index],
            sunrise: daily.sunrise?.[index],
            sunset: daily.sunset?.[index]
        };
    });

    const getDayName = (date, index) => {
        if (index === 0) return 'Bugün';
        if (index === 1) return 'Yarın';
        return date.toLocaleDateString('tr-TR', { weekday: 'long' });
    };

    const formatTime = (isoString) => {
        if (!isoString) return '--:--';
        const date = new Date(isoString);
        return date.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    };

    const getWindDirection = (degrees) => {
        const directions = ['K', 'KD', 'D', 'GD', 'G', 'GB', 'B', 'KB'];
        const index = Math.round(degrees / 45) % 8;
        return directions[index];
    };

    const getUVLevel = (uv) => {
        if (uv <= 2) return { text: 'Düşük', color: '#4CAF50' };
        if (uv <= 5) return { text: 'Orta', color: '#FFC107' };
        if (uv <= 7) return { text: 'Yüksek', color: '#FF9800' };
        if (uv <= 10) return { text: 'Çok Yüksek', color: '#F44336' };
        return { text: 'Aşırı', color: '#9C27B0' };
    };

    const toggleDay = (index) => {
        setExpandedDay(expandedDay === index ? null : index);
    };

    return (
        <div className="detail-container">
            <button className="back-btn" onClick={() => navigate(-1)}>
                <IoArrowBack /> Geri
            </button>

            <div className="current-weather-section">
                <h1 className="city-name">{cityName}</h1>
                <div className="current-icon">
                    <WeatherIcon type={currentIcon} />
                </div>
                <div className="current-temp">{Math.round(current_weather.temperature)}°</div>
                <div className="current-conditions">
                    <span className="condition-item">Rüzgar: {current_weather.windspeed} km/h</span>
                    <span className="condition-item"><IoRainy /> %{currentPrecipitation}</span>
                </div>
            </div>

            <HourlyForecast hourlyData={hourlyChartData} />

            <h3 className="section-subtitle">8 Günlük Tahmin</h3>
            <div className="daily-forecast">
                {dailyForecast.slice(0, 8).map((day, index) => (
                    <div
                        key={index}
                        className={`forecast-card ${expandedDay === index ? 'expanded' : ''}`}
                    >
                        <div
                            className="forecast-row"
                            onClick={() => toggleDay(index)}
                        >
                            <div className="forecast-day">{getDayName(day.date, index)}</div>
                            <div className="forecast-icon">
                                <WeatherIcon type={getIconType(day.weathercode)} />
                            </div>
                            <div className="forecast-precip">
                                %{day.precipProb}
                            </div>
                            <div className="forecast-temps">
                                <span className="max-temp">{Math.round(day.maxTemp)}°</span>
                                <span className="min-temp">{Math.round(day.minTemp)}°</span>
                            </div>
                            <div className={`forecast-chevron ${expandedDay === index ? 'rotated' : ''}`}>
                                <IoChevronDown />
                            </div>
                        </div>

                        <div className={`forecast-details ${expandedDay === index ? 'open' : ''}`}>
                            <div className="details-grid">
                                <div className="detail-item">
                                    <div className="detail-icon"><IoSpeedometer /></div>
                                    <div className="detail-content">
                                        <span className="detail-label">Hissedilen</span>
                                        <span className="detail-value">{Math.round(day.apparentMax)}° / {Math.round(day.apparentMin)}°</span>
                                    </div>
                                </div>

                                <div className="detail-item">
                                    <div className="detail-icon uv-icon" style={{ color: getUVLevel(day.uvIndex).color }}>
                                        <IoSunny />
                                    </div>
                                    <div className="detail-content">
                                        <span className="detail-label">UV İndeksi</span>
                                        <span className="detail-value" style={{ color: getUVLevel(day.uvIndex).color }}>
                                            {Math.round(day.uvIndex)} - {getUVLevel(day.uvIndex).text}
                                        </span>
                                    </div>
                                </div>

                                <div className="detail-item">
                                    <div className="detail-icon"><WiStrongWind /></div>
                                    <div className="detail-content">
                                        <span className="detail-label">Rüzgar</span>
                                        <span className="detail-value">{Math.round(day.windSpeed)} km/h {getWindDirection(day.windDirection)}</span>
                                    </div>
                                </div>

                                <div className="detail-item">
                                    <div className="detail-icon"><IoWater /></div>
                                    <div className="detail-content">
                                        <span className="detail-label">Yağış Miktarı</span>
                                        <span className="detail-value">{day.precipSum.toFixed(1)} mm</span>
                                    </div>
                                </div>

                                <div className="detail-item">
                                    <div className="detail-icon sunrise-icon"><WiSunrise /></div>
                                    <div className="detail-content">
                                        <span className="detail-label">Gün Doğumu</span>
                                        <span className="detail-value">{formatTime(day.sunrise)}</span>
                                    </div>
                                </div>

                                <div className="detail-item">
                                    <div className="detail-icon sunset-icon"><WiSunset /></div>
                                    <div className="detail-content">
                                        <span className="detail-label">Gün Batımı</span>
                                        <span className="detail-value">{formatTime(day.sunset)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CityDetail;

