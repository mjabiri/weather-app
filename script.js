document.getElementById('searchButton').addEventListener('click', fetchWeather);

document.getElementById('cityInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        fetchWeather();
    }
});

function fetchWeather() {
    const city = document.getElementById('cityInput').value.trim();
    const loadingDiv = document.getElementById('loading');
    const weatherDiv = document.getElementById('weatherDisplay');

    if (!city) {        //dont run API if input is empty
        alert("Please enter a city name!");
        return;
    }

    //visible loading indicator
    loadingDiv.classList.remove("hidden");
    weatherDiv.classList.add("hidden");

    //API
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appId=${apiKey}&units=metric`;
    
    fetch(apiUrl)
        .then(res => res.json())
        .then(data => {
            loadingDiv.classList.add("hidden");
            if (data.cod !== 200) {
                weatherDiv.innerHTML = `<p> City not found</p>`;
                weatherDiv.classList.remove("hidden");
                return;
            }

            //Dynamic background
            const weatherMain = data.weather[0].main;

            if (weatherMain === "Clear") {
                document.body.style.background = "linear-gradient(135deg, #fceabb, #f8b500";
            }

            else if (weatherMain === "Clouds") {
                document.body.style.background = "linear-gradient(135deg, #bdc3c7, #2c3e50";
            }

            else if (weatherMain === "Rain") {
                document.body.style.background = "linear-gradient(135deg, #4e54c8, #8f94fb";
            }

            else if (weatherMain === "Snow") {
                document.body.style.background = "linear-gradient(135deg, #e6dada, #274046";
            }

            else if (weatherMain === "Thunderstorm") {
                document.body.style.background = "linear-gradient(135deg, #141e30, #243b55";
            }

            else {
                document.body.style.background = "linear-gradient(135deg, #5f9cff, #6dd5ed";
            }

            const icon = data.weather[0].icon;

            weatherDiv.innerHTML = `
                <h2>${data.name}</h2>
                <img src="https://openweathermap.org/img/wn/${icon}@2x.png" />
                <p><strong>${data.main.temp}°C</strong></p>
                <p>Condition: ${weatherMain}</p>
                <p>${data.weather[0].description}</p>
                <p> Humidity: ${data.main.humidity}%</p>
                <p> Wind: ${data.wind.speed} m/s</p>
            `;

            weatherDiv.classList.remove("hidden");
        })
        .catch(() => {
            loadingDiv.classList.add("hidden");
            weatherDiv.innerHTML = `<p> Something went wrong</p>`;
            weatherDiv.classList.remove("hidden");
        });
}