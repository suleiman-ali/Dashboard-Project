// Weather Tile
function loadWeather() {

    document.getElementById("weather").textContent = "...";

    fetch("https://wttr.in/Zanzibar?format=j1")
        .then(response => response.json())
        .then(data => {

            const temp =
                data.current_condition[0].temp_C;

            document.getElementById("weather").textContent =
                temp + "°C";

        })
        .catch(error => {

            document.getElementById("weather").textContent = "—";

        });
}
// Exchange Rate Tile
function loadRate() {

    document.getElementById("rate").textContent = "...";

    fetch("https://open.er-api.com/v6/latest/USD")
        .then(response => response.json())
        .then(data => {
           document.getElementById("rate").textContent =
    data.rates.TZS.toFixed(2) + " TZS";
        })
        .catch(error => {
            document.getElementById("rate").textContent = "—";
        });
}

// Population Tile
function loadPopulation() {

    document.getElementById("population").textContent = "...";

    fetch("https://restcountries.com/v3.1/name/tanzania")
        .then(response => response.json())
        .then(data => {
            document.getElementById("population").textContent =
                data[0].population.toLocaleString();
        })
        .catch(error => {
            document.getElementById("population").textContent = "—";
        });
}

// Advice Tile
function loadAdvice() {

    document.getElementById("advice").textContent = "...";

    fetch("https://api.adviceslip.com/advice")
        .then(response => response.json())
        .then(data => {
            document.getElementById("advice").textContent =
                data.slip.advice;
        })
        .catch(error => {
            document.getElementById("advice").textContent = "—";
        });
}

// Load All
function loadDashboard() {
    loadWeather();
    loadRate();
    loadPopulation();
    loadAdvice();
}

// Page Load
loadDashboard();

// Refresh Button
document.getElementById("refreshBtn")
    .addEventListener("click", loadDashboard);