# Weather Application

A simple and intuitive weather application that provides real-time weather information for any city worldwide. Built with vanilla HTML, CSS, and JavaScript, this app fetches weather data from a weather API and displays it in a clean, user-friendly interface.

## Features

-  **Real-time Temperature Display** - Get current temperature for any city
-  **Dynamic Weather Icons** - Visual representation of weather conditions
-  **Humidity Information** - Current humidity percentage
-  **Wind Speed Data** - Current wind speed measurements
-  **City Search** - Easy-to-use search functionality with click or enter
-  **Responsive Design** - Works on desktop and mobile devices

## Demo

![Weather App Screenshot](./images/Capture.PNG)

## Technologies Used

- **HTML5** - Structure and markup
- **CSS3** - Styling and responsive design
- **JavaScript (ES6+)** - Application logic and API integration
- **Weather API** - Real-time weather data source

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection for API calls
- Weather API key (instructions below)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Shareef-deen21/weather_app
   cd weather-app
   ```

2. **Get a Weather API Key**
   - Sign up at [OpenWeatherMap](https://openweathermap.org/api) or your preferred weather API provider
   - Get your free API key
   - Copy the API key for the next step

3. **Configure API Key**
   - Open the JavaScript file (usually `script.js` or `app.js`)
   - Replace the placeholder API key with your actual API key:
   ```javascript
   const API_KEY = 'your_actual_api_key_here';
   ```

4. **Launch the Application**
   - Open `index.html` in your web browser
   - Or use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx http-server
   ```

## Usage

1. **Search for a City**
   - Enter a city name in the search input field
   - Click the search icon or press Enter
   - Wait for the weather data to load

2. **View Weather Information**
   - Current temperature is displayed prominently
   - Weather icon shows current conditions
   - Additional details include humidity and wind speed

3. **Search Another City**
   - Simply enter a new city name and search again

## API Integration

This application uses a weather API to fetch real-time data. The typical API response includes:

```json
{
  "name": "London",
  "main": {
    "temp": 15.6,
    "humidity": 72
  },
  "wind": {
    "speed": 3.2
  },
  "weather": [
    {
      "main": "Clouds",
      "description": "scattered clouds",
      "icon": "03d"
    }
  ]
}
```

## File Structure

```
weather-app/
├── index.html          # Main HTML file
├── style.css           # Stylesheet
├── script.js           # JavaScript application logic
├── README.md           # This file
└── assets/             # Images and icons (if any)
    └── icons/          # Weather condition icons
```

## Customization

### Styling
- Modify `style.css` to change colors, fonts, and layout
- Update responsive breakpoints for different screen sizes

### Features
- Add 5-day forecast functionality
- Include more weather details (UV index, visibility, etc.)
- Add geolocation support for current location weather
- Implement weather history or favorites

### API Configuration
- Switch to different weather API providers
- Add error handling for API failures
- Implement caching for better performance

## Browser Support

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

## Troubleshooting

**Common Issues:**

1. **Weather data not loading**
   - Check your API key is correct and active
   - Verify internet connection
   - Check browser console for error messages

2. **Search not working**
   - Ensure city name is spelled correctly
   - Try searching with country code (e.g., "London, UK")

3. **Icons not displaying**
   - Check if icon URLs are accessible
   - Verify icon mapping in JavaScript

## Acknowledgments

- Weather data provided by [Weather API Provider]
- Icons from [Icon Source] (if applicable)
- Inspiration from various weather applications

## Contact

- **Developer:** [Shareef Deen]
- **GitHub:** [Shareef-deen21](https://github.com/Shareef-deen21?tab=repositories)
- **LinkedIn:** [Shareef Deen](https://lk.linkedin.com/in/shareef-deen-69480331a)

---

 If you found this project helpful, please give it a star on GitHub!
