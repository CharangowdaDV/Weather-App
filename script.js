const apiUrl = 'https://wttr.in/';

document.getElementById('get-weather-btn').addEventListener('click', () => {
    const city = document.getElementById('city-input').value;
    if (city) {
        fetchWeather(city);
    } else {
        alert('Please enter a city name');
    }
});

async function fetchWeather(city) {
    try {
        const response = await fetch(`${apiUrl}${city}?format=j1`);
        if (!response.ok) {
            throw new Error('City not found');
        }
        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        document.getElementById('weather-display').innerHTML = `<p>Error: ${error.message}</p>`;
    }
}

function displayWeather(data) {
    const name = data.nearest_area[0].areaName[0].value;
    const temp = data.current_condition[0].temp_C;
    const description = data.current_condition[0].weatherDesc[0].value;
    const humidity = data.current_condition[0].humidity;
    const weatherHtml = `
        <h2>${name}</h2>
        <p>Temperature: ${temp}°C</p>
        <p>Description: ${description}</p>
        <p>Humidity: ${humidity}%</p>
    `;
    document.getElementById('weather-display').innerHTML = weatherHtml;
}
