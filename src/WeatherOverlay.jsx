import React from 'react';
import './WeatherOverlay.css';

const WeatherOverlay = ({ type, temp }) => {
  const isExtremeCold = temp < -10;

  const renderRain = () => {
    return [...Array(40)].map((_, i) => (
      <div key={i} className="rain-drop" style={{
        left: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 2}s`,
        animationDuration: `${0.4 + Math.random() * 0.4}s`,
        opacity: 0.2 + Math.random() * 0.5
      }}></div>
    ));
  };

  const renderSnow = () => {
    const flakeCount = isExtremeCold ? 60 : 40; // More snow in extreme cold
    return [...Array(flakeCount)].map((_, i) => (
      <div key={i} className="snow-particle" style={{
        left: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 5}s`,
        animationDuration: `${2 + Math.random() * 4}s`,
        opacity: 0.4 + Math.random() * 0.6,
        fontSize: `${12 + Math.random() * 18}px`,
        transform: `scale(${0.6 + Math.random()})`
      }}>❄</div>
    ));
  };

  const renderClouds = () => {
    return [...Array(6)].map((_, i) => (
      <div key={i} className="cloud-shape" style={{
        top: `${5 + Math.random() * 45}%`,
        left: `${-30 + Math.random() * 130}%`,
        animationDelay: `${Math.random() * 15}s`,
        animationDuration: `${40 + Math.random() * 80}s`,
        opacity: 0.15 + Math.random() * 0.25,
        transform: `scale(${1.2 + Math.random() * 2.5})`
      }}></div>
    ));
  };

  const renderSun = () => {
    return (
      <div className="sun-container">
        <div className="sun-core"></div>
        <div className="sun-rays">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="ray" style={{
              transform: `rotate(${i * 30}deg) translateY(-85%)`
            }}></div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="weather-overlay">
      {/* Snow shows if type is Snow OR if it's extreme cold */}
      {(type === "Snow" || isExtremeCold) && renderSnow()}
      
      {/* Other weather visuals */}
      {(type === "Rain" || type === "Drizzle") && renderRain()}
      {type === "Clouds" && renderClouds()}
      {type === "Clear" && renderSun()}
      {type === "Thunderstorm" && (
        <>
          {renderRain()}
          <div className="lightning-flash"></div>
        </>
      )}
    </div>
  );
};

export default WeatherOverlay;
