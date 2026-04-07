import { useState, useEffect, useRef } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import WeatherOverlay from "./WeatherOverlay";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Volume2, VolumeX } from "lucide-react";

// Using more reliable, direct MP3 links from a stable source
const WEATHER_SOUNDS = {
    Rain: "https://cdn.pixabay.com/audio/2024/10/30/audio_42e6870f29.mp3",
    Drizzle: "https://cdn.pixabay.com/audio/2024/10/30/audio_42e6870f29.mp3",
    Thunderstorm: "https://cdn.pixabay.com/audio/2024/10/30/audio_42e6870f29.mp3",
    Snow: "https://cdn.pixabay.com/audio/2025/12/28/audio_51b7de1a9f.mp3",
    Clouds: "https://cdn.pixabay.com/audio/2025/12/28/audio_51b7de1a9f.mp3",
    Mist: "https://cdn.pixabay.com/audio/2025/12/28/audio_51b7de1a9f.mp3",
    Haze: "https://cdn.pixabay.com/audio/2025/12/28/audio_51b7de1a9f.mp3",
    Fog: "https://cdn.pixabay.com/audio/2025/12/28/audio_51b7de1a9f.mp3",
    Clear: "https://cdn.pixabay.com/audio/2022/03/15/audio_442b144fc5.mp3",
};

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Delhi",
        temp: 25,
        tempMin: 23,
        tempMax: 27,
        humidity: 47,
        feelsLike: 26,
        weather: "Haze",
        description: "haze",
        windSpeed: 3.5,
        pressure: 1012,
        visibility: 5.2,
        forecast: [
            { time: "12:00 PM", temp: 25 },
            { time: "03:00 PM", temp: 26 },
            { time: "06:00 PM", temp: 24 },
            { time: "09:00 PM", temp: 22 },
            { time: "12:00 AM", temp: 21 },
            { time: "03:00 AM", temp: 20 },
            { time: "06:00 AM", temp: 19 },
            { time: "09:00 AM", temp: 23 },
        ]
    });

    const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
    const [isMuted, setIsMuted] = useState(true);
    const audioRef = useRef(new Audio());

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date().toLocaleTimeString());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // Handle Weather Change Sound
    useEffect(() => {
        const audio = audioRef.current;
        const soundUrl = WEATHER_SOUNDS[weatherInfo.weather] || WEATHER_SOUNDS.Clear;

        audio.src = soundUrl;
        audio.loop = true;
        audio.volume = 0.25;

        if (!isMuted) {
            audio.play().catch(e => console.log("Weather change play blocked"));
        }
    }, [weatherInfo.weather]);

    useEffect(() => {
        document.body.setAttribute("data-weather", weatherInfo.weather);
        return () => document.body.removeAttribute("data-weather");
    }, [weatherInfo.weather]);

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    };

    return (
        <main className="app-wrapper">
            <div className="aurora-container">
                <div className="aurora-blob aurora-1"></div>
                <div className="aurora-blob aurora-2"></div>
                <div className="aurora-blob aurora-3"></div>
                <WeatherOverlay type={weatherInfo.weather} temp={weatherInfo.temp} />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="main-container"
            >
                <div className="top-bar">
                    <div className="bar-controls">
                        <button
                            className={`sound-toggle glass-panel ${isMuted ? 'muted' : ''}`}
                            onClick={() => {
                                const newMuteState = !isMuted;
                                setIsMuted(newMuteState);
                                if (!newMuteState) {
                                    audioRef.current.play().catch(e => console.log("Init play"));
                                } else {
                                    audioRef.current.pause();
                                }
                            }}
                        >
                            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                            <span>{isMuted ? 'Turn Sound ON' : 'Turn Sound OFF'}</span>
                        </button>
                        <div className="live-clock glass-panel">
                            <Clock size={16} className="clock-icon" />
                            <span>{currentTime}</span>
                        </div>
                    </div>
                </div>

                <div className="header">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="title"
                    >
                        Weather <span className="accent">Pulse</span>
                    </motion.h1>
                </div>

                <SearchBox updateInfo={updateInfo} />

                <AnimatePresence mode="wait">
                    <motion.div
                        key={weatherInfo.city}
                        initial={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }}
                        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                        exit={{ opacity: 0, scale: 1.02, filter: "blur(4px)" }}
                        transition={{ duration: 0.5 }}
                    >
                        <InfoBox info={weatherInfo} />
                    </motion.div>
                </AnimatePresence>
            </motion.div>
        </main>
    );
}