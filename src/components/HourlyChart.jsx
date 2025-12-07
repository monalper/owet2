import React from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid
} from 'recharts';
import './HourlyChart.css';

const HourlyChart = ({ hourlyData }) => {
    if (!hourlyData || hourlyData.length === 0) {
        return null;
    }

    // Format time for display
    const formatTime = (timeStr) => {
        const date = new Date(timeStr);
        return date.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    };

    // Custom tooltip
    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className="chart-tooltip">
                    <p className="tooltip-time">{formatTime(data.time)}</p>
                    <p className="tooltip-temp">{Math.round(data.temperature)}°C</p>
                    <p className="tooltip-feel">Hissedilen: {Math.round(data.apparentTemp)}°C</p>
                    <p className="tooltip-precip">Yağış: %{data.precipitation}</p>
                    <p className="tooltip-humidity">Nem: %{data.humidity}</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="hourly-chart-container">
            <h3 className="chart-title">Saatlik Sıcaklık</h3>
            <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={hourlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                        <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#CC3355" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#CC3355" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ddd" vertical={false} />
                    <XAxis
                        dataKey="time"
                        tickFormatter={formatTime}
                        tick={{ fill: '#666', fontSize: 12 }}
                        axisLine={{ stroke: '#ddd' }}
                        tickLine={false}
                    />
                    <YAxis
                        tick={{ fill: '#666', fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(val) => `${val}°`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                        type="monotone"
                        dataKey="temperature"
                        stroke="#CC3355"
                        strokeWidth={2}
                        fill="url(#tempGradient)"
                        dot={false}
                        activeDot={{ r: 5, stroke: '#CC3355', strokeWidth: 2, fill: '#fff' }}
                    />
                </AreaChart>
            </ResponsiveContainer>

            <h3 className="chart-title">Yağış Olasılığı</h3>
            <ResponsiveContainer width="100%" height={120}>
                <AreaChart data={hourlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                        <linearGradient id="precipGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3399CC" stopOpacity={0.5} />
                            <stop offset="95%" stopColor="#3399CC" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ddd" vertical={false} />
                    <XAxis
                        dataKey="time"
                        tickFormatter={formatTime}
                        tick={{ fill: '#666', fontSize: 12 }}
                        axisLine={{ stroke: '#ddd' }}
                        tickLine={false}
                    />
                    <YAxis
                        tick={{ fill: '#666', fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                        domain={[0, 100]}
                        tickFormatter={(val) => `%${val}`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                        type="monotone"
                        dataKey="precipitation"
                        stroke="#3399CC"
                        strokeWidth={2}
                        fill="url(#precipGradient)"
                        dot={false}
                        activeDot={{ r: 5, stroke: '#3399CC', strokeWidth: 2, fill: '#fff' }}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default HourlyChart;
