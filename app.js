const citySelect = document.getElementById("city");
const fetchButton = document.getElementById("fetchButton");
const output = document.getElementById("output");

async function fetchWeather(lat, lon, cityName) {
  output.className = "";
  output.textContent = "Loading weather data...";

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();
    const weather = data.current_weather;

    if (
      !weather ||
      typeof weather.temperature !== "number" ||
      typeof weather.windspeed !== "number"
    ) {
      throw new Error("The weather response is missing expected data.");
    }

    output.innerHTML = `
      <strong>Current Weather in ${cityName}</strong><br>
      Temperature: ${weather.temperature} °C<br>
      Wind Speed: ${weather.windspeed} km/h
    `;
  } catch (error) {
    output.className = "error";
    output.textContent = `Unable to fetch weather data. ${error.message}`;
  }
}

fetchButton.addEventListener("click", () => {
  const [lat, lon] = citySelect.value.split(",").map(Number);
  fetchWeather(lat, lon, citySelect.options[citySelect.selectedIndex].text);
});
