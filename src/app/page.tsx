'use client'

import Image from "next/image";
// import { error } from "console";
import { useState } from "react";

interface WeatherData {
  name: string;
  main: { temp: number; humidity: number };
  weather: { description: string; icon: string }[];
}

export default function Home() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = async () => {
    try {
      const response = await fetch (
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}&units=metric`
      );
      if (!response.ok) throw new Error('City not found');
        const data: WeatherData = await response.json();
        setWeatherData(data);
        setError(null);
    } catch {
        setError('City not found. Try again!');
        setWeatherData(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city) fetchWeather();
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-cyan-500">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-4">Weather App</h1>
        <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
          <input type="text" placeholder="Enter City Name" 
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="p-2 border rounded w-full focus:outline-none focus:ring-2 focus-within:ring-blue-500"
          />
          <button type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Get Weather
          </button>
        </form>
        {error && <p className="text-red-500 text-center">{error}</p>}
        {weatherData && (
          <div className="text-center">
            <h2 className="text-xl font-semibold">{weatherData.name}</h2>
            <Image
              src={`https://openweathermap.org/img/w/${weatherData.weather[0].icon}.png`}
              alt={weatherData.weather[0].description} 
              width={100}   // required
              height={100}  // required 
              className="mx-auto"
            />
            
            <p className="text-lg">Temperature: {weatherData.main.temp}C</p>
            <p className="text-lg">Weather: {weatherData.weather[0].description}C</p>
            <p className="text-lg">Humidity: {weatherData.main.humidity}%</p>
          </div>
        )}
      </div>
    </div>
  );
}
