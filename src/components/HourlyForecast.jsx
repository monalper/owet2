import React, { useRef, useEffect, useState } from 'react';
import WeatherIcon from './WeatherIcon';
import { getIconType } from '../api/weatherApi';
import { IoWater } from 'react-icons/io5';
import './HourlyForecast.css';

const HourlyForecast = ({ hourlyData }) => {
    const scrollRef = useRef(null);
    const [linePoints, setLinePoints] = useState('');

    const formatTime = (timeStr) => {
        const date = new Date(timeStr);
        return date.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    };

    // Calculate min/max for line positioning
    const temps = hourlyData?.map(h => h.temperature) || [];
    const minTemp = Math.min(...temps);
    const maxTemp = Math.max(...temps);
    const tempRange = maxTemp - minTemp || 1;

    const getYPosition = (temp) => {
        const normalized = (temp - minTemp) / tempRange;
        return 42 - normalized * 34; // SVG Y is inverted, range from 8 to 42 in a 50px height
    };

    useEffect(() => {
        if (!hourlyData || hourlyData.length === 0) return;

        // Calculate polyline points
        const itemWidth = 70;
        const points = hourlyData.map((hour, index) => {
            const x = index * itemWidth + itemWidth / 2;
            const y = getYPosition(hour.temperature);
            return `${x},${y}`;
        }).join(' ');

        setLinePoints(points);
    }, [hourlyData, minTemp, maxTemp]);

    if (!hourlyData || hourlyData.length === 0) {
        return null;
    }

    const itemWidth = 70;
    const svgWidth = hourlyData.length * itemWidth;

    return (
        <div className="hourly-forecast-container">
            <div className="hourly-scroll" ref={scrollRef}>
                {/* SVG for continuous line - positioned at chart area level */}
                {/* Offset: time(~22px) + icon(44px) + temp(~18px + 16px margin) = ~100px */}
                <svg
                    className="hourly-line-svg"
                    width={svgWidth}
                    height="50"
                    style={{ position: 'absolute', top: 100, left: 20, pointerEvents: 'none', zIndex: 1 }}
                >
                    <polyline
                        points={linePoints}
                        fill="none"
                        stroke="#CC3355"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    {/* Dots on the line */}
                    {hourlyData.map((hour, index) => {
                        const x = index * itemWidth + itemWidth / 2;
                        const y = getYPosition(hour.temperature);
                        return (
                            <circle
                                key={index}
                                cx={x}
                                cy={y}
                                r="4"
                                fill="#CC3355"
                            />
                        );
                    })}
                </svg>

                {hourlyData.map((hour, index) => (
                    <div key={index} className="hourly-item">
                        <div className="hourly-time">{formatTime(hour.time)}</div>
                        <div className="hourly-icon">
                            <WeatherIcon type={getIconType(hour.weathercode)} />
                        </div>
                        <div className="hourly-temp">{Math.round(hour.temperature)}°</div>
                        <div className="hourly-chart-area" />
                        <div className="hourly-precip">
                            <IoWater className="precip-icon" />
                            <span>%{hour.precipitation}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HourlyForecast;
