# 🌤️ Weather Dashboard

A modern, responsive weather dashboard that provides real-time weather information, interactive maps, and 5-day forecasts for cities worldwide. Built with vanilla HTML, CSS, and JavaScript using completely free weather APIs.

## ✨ Features

### 🌡️ Real-Time Weather Data

- Current temperature with "feels like" readings
- Humidity, wind speed, and UV index
- Accurate weather descriptions and conditions
- Auto-updating timestamps

### 🗺️ Interactive Weather Map

- **Zoomable/Pannable Map**: Built with Leaflet.js and OpenStreetMap
- **Weather Overlays**: Temperature gradients, cloud cover, and precipitation
- **Location Markers**: Auto-centers on searched cities with popup info
- **Layer Controls**: Toggle between different weather visualizations

### 📅 5-Day Forecast

- Daily high/low temperatures
- Weather conditions with appropriate icons
- Hover effects and smooth animations
- Responsive card layout

### 🎨 Dynamic UI

- **Weather-Adaptive Backgrounds**: Colors change based on conditions
- **Glassmorphism Design**: Modern translucent cards with backdrop blur
- **Smooth Animations**: Loading states, card transitions, and hover effects
- **Responsive Layout**: Works on desktop, tablet, and mobile devices

### 🌍 Global Search

- Search any city worldwide
- Intelligent location matching
- Error handling for invalid locations
- Real-time data updates

### 🚀 Live Demo

#### 🔗 [View Live Demo](https://weather-app-lilac-rho-14.vercel.app) <!-- Add your deployment URL here -->

## 🛠️ Technologies Used

- HTML5 - Semantic markup and structure
- CSS3 - Advanced styling with gradients, animations, and grid layouts
- JavaScript (ES6+) - Async/await, fetch API, DOM manipulation
- Leaflet.js - Interactive mapping library
- OpenStreetMap - Free map tiles
- Open-Meteo API - Free weather data (no API key required)
- OpenWeatherMap - Weather map overlays

## 📦 Installation & Setup

### Quick Start (No API Keys Required!)

1. Clone the repository

```bash

git clone https://github.com/pukkawit/weather-app.git
cd weather-app

```

2. Open in browser

```bash
# Simply open index.html in your web browser
open index.html

# or

python -m http.server 8000 # For local server

```

3. Start using!

- No configuration needed
- No API keys required
- Works immediately out of the box

### Optional: Custom Weather Map Tiles

If you want to use your own OpenWeatherMap API key for weather overlays:

1. Get a free API key from OpenWeatherMap
2. Replace the demo key in the code:

```javascript
// In the addWeatherLayer function, replace:
appid=439d4b804bc8187953eb36d2a8c26a02
// With your key:
appid=YOUR_API_KEY_HERE

```

## 🌐 APIs Used (All Free!)

### Primary Weather Data: Open-Meteo

- **URL**: [OPEN METEO](https://open-meteo.com/)
- **Cost**: Completely free
- **Features**: Current weather, forecasts, no API key needed
- **Limits**: None for reasonable use

### Geocoding: Open-Meteo Geocoding

- **URL**: [OPEN METEO](https://geocoding-api.open-meteo.com/)
- **Cost**: Free
- **Features**: City name to coordinates conversion

### **Maps**: OpenStreetMap + Leaflet

- **Base Maps**: OpenStreetMap (free, open-source)
- **Library**: Leaflet.js (free, open-source)
- **Weather Overlays**: OpenWeatherMap tiles (free tier)

## 📁 File Structure

```canvas

weather-dashboard/
│
├── index.html # Main HTML file
├── README.md # This file
├── screenshot.png # App screenshot (optional)
└── assets/ # Optional assets folder
├── icons/ # Custom weather icons
└── images/ # Additional images

```

## 🎯 Key Features Breakdown

### Weather Data Display

```javascript
// Real-time weather fetching
const weatherData = await fetchWeatherData(cityName);
// Includes: temp, humidity, wind, UV index, forecast
```

## Interactive Map

```javascript
// Initialize Leaflet map with weather overlays
const map = L.map("weatherMap").setView([lat, lng], 8);
// Add temperature, cloud, precipitation layers
```

## Responsive Design

```css
/_ Mobile-first approach _/ @media (max-width: 768px) {
  .dashboard {
    grid-template-columns: 1fr;
  }
}
```

## 🔧 Customization

### Adding New Weather Layers

```javascript
// Add new layer type in toggleMapLayer function
case 'wind':
layerUrl = `https://tile.openweathermap.org/map/wind_new/{z}/{x}/{y}.png?appid=${API_KEY}`;
break;
```

### Modifying Color Themes

```javascript
/_ Update weather-based backgrounds _/;
function updateBackground(weather) {
  if (weather.includes("rain")) {
    body.style.background =
      "linear-gradient(135deg, #636e72, #2d3436, #74b9ff)";
  }
}
```

### Adding More Weather Details

```javascript

// Extend the weather data object
current: {
temp: data.temperature,
pressure: data.pressure, // Add pressure
visibility: data.visibility, // Add visibility
// ... other fields
}

```

## 🚀 Deployment

### GitHub Pages (Free)

1. Push code to GitHub repository
2. Go to Settings > Pages
3. Select source branch (main/master)
4. Your app will be live at: `https://yourusername.github.io/weather-app`

### Netlify (Free)

1. Connect your GitHub repository
2. Deploy automatically on push
3. Get custom domain options

### Vercel (Free)

1. Import from GitHub
2. Deploy with zero configuration
3. Automatic HTTPS and CDN

## 🐛 Troubleshooting

### Common Issues

_Map not loading_:

- Check internet connection
- Ensure Leaflet.js CDN is accessible
- Verify console for JavaScript errors

_Weather data not showing_:

- API might be temporarily unavailable
- Check browser console for error messages
- Try a different city name

_Search not working_:

- Verify city spelling
- Try "City, Country" format
- Check network connection

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: git checkout -b new-feature
3. Make your changes and test thoroughly
4. Commit: git commit -am 'Add new feature'
5. Push: git push origin new-feature
6. Submit a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Open-Meteo for providing free weather data
- OpenStreetMap contributors for map data
- Leaflet team for the excellent mapping library
- OpenWeatherMap for weather overlay tiles
- Weather icons from emoji sets

## 📞 Contact

Developer: Witty Umosung (Pukkawit)
Email: [wittyumosung@gmail.com]
LinkedIn: [LinkedIn Profile](https://www.linkedin.com/in/witty-umosung)
Portfolio: [Portfolio Website](https://portfolio-witty-umosung.vercel.app)

🌟 Star this repo if you found it helpful!
Made with ❤️ and ☕ for portfolio demonstration
