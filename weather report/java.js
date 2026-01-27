const apiKey = "0929a607630f47fd92050854262701";

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {
    const location = document.getElementById("locationInput").value;
    if (location === "") {
        alert("Please enter a city name");
        return;
    }
    getWeather(location);
});

async function getWeather(city) {
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        // Location Info
        document.getElementById("city").textContent = data.location.name;
        document.getElementById("country").textContent = data.location.country;
        document.getElementById("localTime").textContent = "Local Time: " + data.location.localtime;

        // Temperature
        document.getElementById("tempC").textContent = data.current.temp_c + " °C";
        document.getElementById("tempF").textContent = data.current.temp_f + " °F";
        document.getElementById("condition").textContent = data.current.condition.text;

        // Extra
        document.getElementById("humidity").textContent = "Humidity: " + data.current.humidity + "%";
        document.getElementById("wind").textContent = "Wind: " + data.current.wind_kph + " kph";
        document.getElementById("aqi").textContent = "Air Quality Index: " + data.current.air_quality["us-epa-index"];

    } catch (error) {
        alert("City not found or API error");
        console.log(error);
    }
}
