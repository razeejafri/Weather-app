# 🌩️ Weather Pulse

**Weather Pulse** is a premium, immersive weather dashboard built with **React** and **Vite**. It offers a sophisticated user experience by combining real-time weather data with dynamic visual effects and ambient soundscapes that respond to the current atmosphere.

![Weather Pulse Preview](https://img.shields.io/badge/Weather-Pulse-blue?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Material UI](https://img.shields.io/badge/Material--UI-007FFF?style=for-the-badge&logo=mui&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer--Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)

---

## ✨ Key Features

- **🔍 Real-time Search:** Instantly fetch weather data for any city worldwide using the OpenWeatherMap API.
- **📊 Interactive Forecasts:** Visualize temperature trends for the next 24 hours with sleek, interactive charts powered by **Recharts**.
- **🔊 Ambient Soundscapes:** Experience the weather through high-quality audio landscapes (Rain, Thunder, Clear Sky, etc.) that adapt to the current conditions.
- **✨ Dynamic Atmosphere:** A living UI featuring "Aurora" background blobs and weather-specific overlays (rain drops, snow flakes, mist) that change based on the weather.
- **💎 Glassmorphism Design:** A modern, premium aesthetic with frosted-glass panels, vibrant gradients, and smooth micro-animations.
- **🕒 Live Clock:** Stay updated with the current local time integrated directly into the dashboard.

---

## 🛠️ Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **UI Components:** [Material UI (MUI)](https://mui.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Charts:** [Recharts](https://recharts.org/)
- **Styling:** Vanilla CSS (Modern CSS Variables & Glassmorphism)
- **API:** [OpenWeatherMap API](https://openweathermap.org/api)

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/weather-pulse.git
   cd weather-pulse
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Setup:**
   Create a `.env` file in the root directory and add your OpenWeatherMap API key:
   ```env
   VITE_WEATHER_API_KEY=your_openweathermap_api_key_here
   ```
   > [!TIP]
   > You can get a free API key by signing up at [OpenWeatherMap](https://home.openweathermap.org/api_keys).

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Build for production:**
   ```bash
   npm run build
   ```

---

## 🎨 Design Philosophy

Weather Pulse is designed to be more than just a data display; it's an **atmospheric experience**. 

- **Glassmorphism:** We use high-blur backgrounds and thin borders to create a sense of depth and elegance.
- **Micro-interactions:** Every state change, from searching for a city to toggling sound, is accompanied by a smooth Framer Motion animation.
- **Responsive Blobs:** The "Aurora" blobs in the background are not static; they shift and change colors to match the "vibe" of the weather—cool blues for rain, warm oranges for clear skies, and soft grays for haze.

---

## 📜 License

This project is open-source and available under the [MIT License](LICENSE).

---

Developed with ❤️ using React & Vite.
