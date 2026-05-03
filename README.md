# 🌤️ Weather Dashboard

A beautiful, minimal, and mobile-responsive weather dashboard with a secure proxy server to protect your API key.

## Features

✨ **Beautiful UI** - Modern, clean, and intuitive design
📱 **Mobile Responsive** - Works seamlessly on all devices
🔒 **Secure API** - Proxy server protects your API key
⚡ **Fast & Efficient** - Quick weather data retrieval
🎨 **Minimalist Design** - Focus on what matters

## Project Structure

```
weather-dashboard/
├── server.js              # Express.js backend (proxy server)
├── package.json           # Node.js dependencies
├── .env.example          # Example environment variables
├── .gitignore            # Git ignore rules
├── public/               # Frontend files
│   ├── index.html        # Main HTML file
│   ├── css/
│   │   └── style.css     # Styling
│   └── js/
│       └── script.js     # Frontend logic
└── README.md             # This file
```

## Getting Started

### Prerequisites

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **OpenWeatherMap API Key** - [Get Free API Key](https://openweathermap.org/api)

### Step 1: Get Your API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Go to your API keys section
4. Copy your API key (the default one is fine)

### Step 2: Setup Project

1. Navigate to the project directory:
   ```bash
   cd path/to/weather-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```

4. Edit the `.env` file and add your OpenWeatherMap API key:
   ```
   OPENWEATHER_API_KEY=your_actual_api_key_here
   PORT=3000
   NODE_ENV=development
   ```

### Step 3: Run the Server

Start the development server:
```bash
npm start
```

You should see:
```
🌤️  Weather Dashboard Server running on http://localhost:3000
```

### Step 4: Open in Browser

Visit `http://localhost:3000` in your web browser

## How It Works

### Frontend → Backend Flow

1. **User Search** - User enters a city name and clicks search
2. **Frontend Request** - JavaScript sends request to `/api/weather?city=London`
3. **Proxy Server** - Express server receives the request
4. **API Call** - Server calls OpenWeatherMap API with your **protected API key**
5. **Response** - Server returns weather data to frontend
6. **Display** - Frontend displays beautiful weather card

### Security

Your API key is:
- ✅ Stored on the server only (not exposed to frontend)
- ✅ Never sent to the browser
- ✅ Protected from being exposed in network requests
- ✅ Can be rotated without updating the frontend

## API Endpoints

### Get Weather
```
GET /api/weather?city=London
```

**Query Parameters:**
- `city` (required) - City name to search for

**Response:**
```json
{
  "city": "London",
  "country": "GB",
  "temperature": 15.2,
  "feelsLike": 14.8,
  "tempMin": 12.5,
  "tempMax": 16.8,
  "humidity": 72,
  "pressure": 1013,
  "description": "partly cloudy",
  "icon": "02d",
  "windSpeed": 3.5,
  "clouds": 40,
  "sunrise": 1631536800,
  "sunset": 1631584200,
  "timestamp": 1631560800
}
```

### Health Check
```
GET /api/health
```

**Response:**
```json
{
  "status": "Server is running"
}
```

## Error Handling

The dashboard handles errors gracefully:

- **City not found** - "City not found" message
- **Invalid API key** - Server will show error (check .env file)
- **Network error** - Retry message appears
- **Server offline** - Warning message on load

## Customization

### Change Port
Edit `.env` file:
```
PORT=8080
```

### Change Units (Celsius to Fahrenheit)
In `server.js`, change:
```javascript
`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
```

To:
```javascript
`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=imperial&appid=${API_KEY}`
```

Then update the UI to show °F instead of °C

### Add More Weather Details
The OpenWeatherMap API returns much more data. You can:
1. Add more fields to `server.js` response
2. Update `index.html` to display them
3. Style with CSS in `style.css`

## Troubleshooting

### "Server is not running" message
- Make sure you ran `npm start`
- Check that `http://localhost:3000` is accessible
- Check console for errors

### "City not found" error
- Verify the city name spelling
- Try with country code: "London, GB"

### "API key not configured" error
- Check your `.env` file exists
- Verify `OPENWEATHER_API_KEY` is set correctly
- Restart the server after updating `.env`

### Port already in use
- Change the PORT in `.env` file
- Or kill the process using that port

## Available Scripts

```bash
npm start    # Start the server
npm run dev  # Same as start (for development)
```

## Technologies Used

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js, Axios
- **API**: OpenWeatherMap API
- **Styling**: Custom CSS with animations

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Environment Variables

```
OPENWEATHER_API_KEY    # Your OpenWeatherMap API key
PORT                   # Server port (default: 3000)
NODE_ENV              # Environment (development/production)
```

## License

MIT

## Support

For issues with:
- **OpenWeatherMap API**: Check their [documentation](https://openweathermap.org/api)
- **Node.js/Express**: Check their respective documentation
- **Project setup**: Review the Getting Started section

## Next Steps (Optional Enhancements)

- Add 5-day forecast
- Add location geolocation support
- Add weather alerts
- Add saved favorite cities
- Add dark/light theme toggle
- Add more weather details (UV index, visibility, etc.)
- Deploy to a hosting service (Heroku, Vercel, etc.)

---

**Happy weather tracking! 🌤️**
