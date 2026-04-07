import { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import "./SearchBox.css";

export default function SearchBox({ updateInfo }) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);
    let [loading, setLoading] = useState(false);

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const FORECAST_URL = "https://api.openweathermap.org/data/2.5/forecast";
    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

    let getWeatherInfo = async () => {
        try {
            // Fetch Current Weather
            const weatherResponse = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            if (!weatherResponse.ok) throw new Error("City not found");
            const weatherJson = await weatherResponse.json();

            // Fetch Forecast
            const forecastResponse = await fetch(`${FORECAST_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            const forecastJson = await forecastResponse.json();

            // Process forecast for the graph (next 8 readings ~ 24 hours)
            const hourlyForecast = forecastJson.list.slice(0, 8).map(item => ({
                time: new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                temp: Math.round(item.main.temp),
            }));

            return {
                city: weatherJson.name,
                temp: Math.round(weatherJson.main.temp),
                tempMin: Math.round(weatherJson.main.temp_min),
                tempMax: Math.round(weatherJson.main.temp_max),
                humidity: weatherJson.main.humidity,
                feelsLike: Math.round(weatherJson.main.feels_like),
                weather: weatherJson.weather[0].main,
                description: weatherJson.weather[0].description,
                windSpeed: weatherJson.wind.speed,
                pressure: weatherJson.main.pressure,
                visibility: weatherJson.visibility / 1000, // km
                forecast: hourlyForecast
            };
        } catch (err) {
            throw err;
        }
    };

    let handleChange = (event) => {
        setCity(event.target.value);
        if (error) setError(false);
    };

    let handleSubmit = async (event) => {
        event.preventDefault();
        if (!city.trim()) return;
        
        setLoading(true);
        try {
            let newInfo = await getWeatherInfo();
            updateInfo(newInfo);
            setCity("");
            setError(false);
        } catch (err) {
            setError(true);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="search-container">
            <form onSubmit={handleSubmit} className="search-form glass-panel">
                <MapPin className="search-icon" size={20} />
                <input
                    type="text"
                    placeholder="Search city..."
                    value={city}
                    onChange={handleChange}
                    className="search-input"
                    required
                />
                <button type="submit" className={`search-button ${loading ? 'loading' : ''}`} disabled={loading}>
                    {loading ? <div className="spinner"></div> : <Search size={20} />}
                </button>
            </form>
            {error && (
                <div className="error-message">
                    Oops! We couldn't find that city.
                </div>
            )}
        </div>
    );
}