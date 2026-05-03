// DOM Elements
const searchForm = document.getElementById('searchForm');
const cityInput = document.getElementById('cityInput');
const weatherCard = document.getElementById('weatherCard');
const loading = document.getElementById('loading');
const errorMessage = document.getElementById('error');
const emptyState = document.getElementById('emptyState');

// Event Listeners
searchForm.addEventListener('submit', handleSearch);

/**
 * Handle form submission for city search
 */
async function handleSearch(e) {
  e.preventDefault();
  const city = cityInput.value.trim();

  if (!city) {
    showError('Please enter a city name');
    return;
  }

  await fetchWeather(city);
}

/**
 * Fetch weather data from the proxy server
 */
async function fetchWeather(city) {
  try {
    // Clear previous errors and hide all sections
    clearError();
    hideAllSections();
    showLoading();

    // Call the proxy endpoint
    const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || 'Failed to fetch weather data');
    }

    const weatherData = await response.json();
    displayWeather(weatherData);
  } catch (error) {
    hideLoading();
    showError(error.message || 'An error occurred while fetching weather data');
  }
}

/**
 * Display weather data on the page
 */
function displayWeather(data) {
  hideLoading();

  // Update city name and country
  document.getElementById('cityName').textContent = `${data.city}, ${data.country}`;

  // Update date and time
  updateDateTime(data.timestamp);

  // Update weather icon
  const iconUrl = `https://openweathermap.org/img/wn/${data.icon}@4x.png`;
  document.getElementById('weatherIcon').src = iconUrl;

  // Update temperature
  document.getElementById('temperature').textContent = Math.round(data.temperature);
  document.getElementById('description').textContent = data.description;
  document.getElementById('feelsLike').textContent = Math.round(data.feelsLike);

  // Update weather details
  document.getElementById('humidity').textContent = `${data.humidity}%`;
  document.getElementById('windSpeed').textContent = `${data.windSpeed.toFixed(1)} m/s`;
  document.getElementById('pressure').textContent = `${data.pressure} hPa`;
  document.getElementById('clouds').textContent = `${data.clouds}%`;
  document.getElementById('tempRange').textContent = `${Math.round(data.tempMin)}° / ${Math.round(data.tempMax)}°`;

  // Update sunrise and sunset times
  const sunrise = formatTime(data.sunrise);
  const sunset = formatTime(data.sunset);
  document.getElementById('sunTimes').textContent = `${sunrise} / ${sunset}`;

  // Show weather card
  weatherCard.classList.remove('hidden');
}

/**
 * Update date and time display
 */
function updateDateTime(timestamp) {
  const date = new Date(timestamp * 1000);
  const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  };
  const formattedDate = date.toLocaleDateString('en-US', options);
  document.getElementById('dateTime').textContent = formattedDate;
}

/**
 * Format timestamp to time string (HH:MM AM/PM)
 */
function formatTime(timestamp) {
  const date = new Date(timestamp * 1000);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

/**
 * Show loading spinner
 */
function showLoading() {
  loading.classList.remove('hidden');
}

/**
 * Hide loading spinner
 */
function hideLoading() {
  loading.classList.add('hidden');
}

/**
 * Show error message
 */
function showError(message) {
  errorMessage.textContent = message;
}

/**
 * Clear error message
 */
function clearError() {
  errorMessage.textContent = '';
}

/**
 * Hide all display sections
 */
function hideAllSections() {
  weatherCard.classList.add('hidden');
  emptyState.classList.add('hidden');
}

/**
 * Fetch and display weather on page load if the server is running
 */
async function checkServerHealth() {
  try {
    const response = await fetch('/api/health');
    if (response.ok) {
      console.log('✅ Server is running');
      emptyState.classList.remove('hidden');
    }
  } catch (error) {
    console.warn('⚠️ Server is not running. Please start the server.');
    emptyState.innerHTML = `
      <p class="empty-emoji">⚠️</p>
      <p class="empty-text">Server is not running. Please start the backend server.</p>
    `;
    emptyState.classList.remove('hidden');
  }
}

// Check server health on page load
document.addEventListener('DOMContentLoaded', checkServerHealth);

// Set focus to input on page load
window.addEventListener('load', () => {
  cityInput.focus();
});
