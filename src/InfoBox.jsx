import { Sun, Cloud, CloudRain, Wind, Droplets, Thermometer, Gauge, Eye, CloudLightning, Snowflake, CloudFog, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import "./infoBox.css";

export default function InfoBox({ info }) {
  const getWeatherIcon = (weather, size = 48) => {
    const props = { size, className: "animate-float" };
    switch (weather) {
      case "Clear": return <Sun {...props} color="#fbbf24" />;
      case "Clouds": return <Cloud {...props} color="#94a3b8" />;
      case "Rain": return <CloudRain {...props} color="#3b82f6" />;
      case "Drizzle": return <CloudRain {...props} color="#60a5fa" />;
      case "Thunderstorm": return <CloudLightning {...props} color="#8b5cf6" />;
      case "Snow": return <Snowflake {...props} color="#e2e8f0" />;
      case "Haze":
      case "Mist":
      case "Fog": return <CloudFog {...props} color="#cbd5e1" />;
      default: return <Sun {...props} color="#fbbf24" />;
    }
  };

  return (
    <div className="info-box glass-panel">
      {/* Main Weather Section */}
      <div className="main-weather-section">
        <div className="city-info">
          <h2 className="city-name">{info.city}</h2>
          <p className="weather-desc">{info.description}</p>
          <div className="temp-container">
            <span className="current-temp">{info.temp}°</span>
            <div className="temp-meta">
              <span className="feels-like">Feels like {info.feelsLike}°</span>
              <div className="min-max">
                <span className="max">H: {info.tempMax}°</span>
                <span className="min">L: {info.tempMin}°</span>
              </div>
            </div>
          </div>
        </div>
        <div className="weather-visual">
          {getWeatherIcon(info.weather, 140)}
        </div>
      </div>

      {/* Forecast Section */}
      <div className="forecast-section">
        <div className="section-header">
          <TrendingUp size={20} className="section-icon" />
          <h3 className="section-title">24-Hour Forecast</h3>
        </div>
        <div className="graph-wrapper">
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={info.forecast}>
              <defs>
                <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
              <XAxis
                dataKey="time"
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
                dy={10}
              />
              <YAxis hide domain={['dataMin - 1', 'dataMax + 1']} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(2, 6, 23, 0.95)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '16px',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.4)',
                  padding: '12px'
                }}
                itemStyle={{ color: 'var(--primary)', fontWeight: 700 }}
                cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1 }}
              />
              <Area
                type="monotone"
                dataKey="temp"
                stroke="var(--primary)"
                fillOpacity={1}
                fill="url(#colorTemp)"
                strokeWidth={4}
                animationDuration={2000}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-header">
            <Droplets size={18} className="metric-icon" />
            <span className="metric-label">Humidity</span>
          </div>
          <span className="metric-value">{info.humidity}%</span>
        </div>
        <div className="metric-card">
          <div className="metric-header">
            <Wind size={18} className="metric-icon" />
            <span className="metric-label">Wind</span>
          </div>
          <span className="metric-value">{info.windSpeed} <small>km/h</small></span>
        </div>
        <div className="metric-card">
          <div className="metric-header">
            <Gauge size={18} className="metric-icon" />
            <span className="metric-label">Pressure</span>
          </div>
          <span className="metric-value">{info.pressure} <small>hPa</small></span>
        </div>
        <div className="metric-card">
          <div className="metric-header">
            <Eye size={18} className="metric-icon" />
            <span className="metric-label">Visibility</span>
          </div>
          <span className="metric-value">{info.visibility} <small>km</small></span>
        </div>
      </div>
    </div>
  );
}
