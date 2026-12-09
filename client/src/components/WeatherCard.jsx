import { useState, useEffect } from 'react';

function getSuggestion(code, temp) {
    if (code >= 51) return 'Wet weather: try an indoor workout.';
    if (temp < 35) return 'It is cold out: layer up or train indoors.';
    if (temp > 90) return 'It is hot: work out early or stay inside.';
    return 'Good day for an outdoor run!';
}

export default function WeatherCard() {
    const [city, setCity] = useState('Greensboro'); // change this to your own city
    const [input, setInput] = useState('Greensboro');
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadWeather() {
            setLoading(true);
            setError('');
            try {
                const geoRes = await fetch(
                    'https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(city) + '&count=1'
                );
                const geo = await geoRes.json();
                if (!geo.results || geo.results.length === 0) throw new Error('City not found: ' + city);
                const place = geo.results[0];

                const weatherRes = await fetch(
                    'https://api.open-meteo.com/v1/forecast?latitude=' + place.latitude +
                    '&longitude=' + place.longitude +
                    '&current=temperature_2m,weather_code&temperature_unit=fahrenheit'
                );
                if (!weatherRes.ok) throw new Error('Weather service unavailable');
                const data = await weatherRes.json();

                setWeather({
                    name: place.name,
                    temp: data.current.temperature_2m,
                    code: data.current.weather_code,
                });
            } catch (err) {
                setWeather(null);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        loadWeather();
    }, [city]);

    function handleSubmit(e) {
        e.preventDefault();
        if (input.trim()) setCity(input.trim());
    }

    return (
        <section className="card weather">
            <h2>Weather</h2>
            {loading && <p className="muted">Checking the forecast…</p>}
            {weather && !loading && (
                <>
                    <p className="weather-temp">{Math.round(weather.temp)}°F <span>in {weather.name}</span></p>
                    <p>{getSuggestion(weather.code, weather.temp)}</p>
                </>
            )}
            {error && !loading && <p className="error-text">{error}</p>}

            <form onSubmit={handleSubmit} className="inline-form">
                <label htmlFor="weather-city">Check a city</label>
                <div className="inline-row">
                    <input id="weather-city" value={input} onChange={(e) => setInput(e.target.value)} />
                    <button className="btn" type="submit">Check</button>
                </div>
            </form>
        </section>
    );
}