import React, { useState } from 'react';
import axios from 'axios';

const Weather = () => {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState("");
    const apiKey = "b191c68b2b2f1bd19f1eb5a4f4d0028e";

    const getWeatherData = async (e) => {
        e.preventDefault();
        if (!city) return setError("Please enter a city");

        try {
            // Using Axios (automatically parses JSON)
            const response = await axios.get(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
            );
            setWeather(response.data);
            setError("");
        } catch (err) {
            setError("City not found. Please try again.");
            setWeather(null);
        }
    };

    return (
        <div className="weather-container">
            <form onSubmit={getWeatherData}>
                <input 
                    type="text" 
                    value={city} 
                    onChange={(e) => setCity(e.target.value)} 
                    placeholder="Enter city" 
                />
                <button type="submit">Get Weather</button>
            </form>

            {error && <p className="error">{error}</p>}

            {/* Conditional Rendering as mentioned in your resume */}
            {weather && (
                <div className="card">
                    <h1>{weather.name}</h1>
                    <p>Temperature: {Math.round(weather.main.temp)}°C</p>
                    <p>Humidity: {weather.main.humidity}%</p>
                    <p>{weather.weather[0].description}</p>
                    <div className="emoji">{getWeatherEmoji(weather.weather[0].id)}</div>
                </div>
            )}
        </div>
    );
};

// ... include your getWeatherEmoji function here ...

export default Weather;