import { useState } from "react";

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");   

  async function fetchWeather() {
    setLoading(true);
    setError("");

    const latitude = 16.8524;
    const longitude = 74.5815;

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;

    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Failed to fetch weather data");
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError("Error fetching weather data");
    }

    setLoading(false);
  }

  return (
    <div className="container">
      <h1>Weather App</h1>

      <button onClick={fetchWeather}>Get Weather</button>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {weather && (
        <div className="weather-box">
          <h2>Current Weather</h2>
          <p>Temperature: {weather.current_weather.temperature}°C</p>
          <p>Wind Speed: {weather.current_weather.windspeed} km/h</p>

          <h2>Weekly Forecast</h2>
          {weather.daily.time.map((day, index) => (
            <div key={index} className="forecast-item">
              <p>Date: {day}</p>
              <p>
                Max: {weather.daily.temperature_2m_max[index]}°C | Min:{" "}
                {weather.daily.temperature_2m_min[index]}°C
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;