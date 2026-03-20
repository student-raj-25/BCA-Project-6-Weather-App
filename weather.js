const inputBox = document.querySelector('.input-box');
const searchBtn = document.getElementById('searchBtn');
const weather_img = document.querySelector('.weather-img');
const temperature = document.querySelector('.temperature');
const description = document.querySelector('.description');
const humidity = document.getElementById('humidity');
const wind_speed = document.getElementById('wind-speed');
const location_not_found = document.querySelector('.location-not-found');
const weather_body = document.querySelector('.weather-body');





async function checkWeather(city) {
    const api_key = "aa9acd79fc7129d1b0e4d439ec29dc2c";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;
    const weather_data = await fetch(`${url}`).then(response => response.json());
    if (weather_data.cod === `404`) {
        location_not_found.style.display = "flex";
        weather_body.style.display = "none";
        console.log("error");
        return;
    }
    location_not_found.style.display = "none";
    weather_body.style.display = "flex";
    temperature.innerHTML = `${Math.round(weather_data.main.temp - 273.15)}°C`;
    description.innerHTML = `${weather_data.weather[0].description}`;
    humidity.innerHTML = `${weather_data.main.humidity}%`;
    wind_speed.innerHTML = `${weather_data.wind.speed}km/H`;


    switch (weather_data.weather[0].main) {
        case 'Clouds':
            weather_img.src = "/Project-16/assest/cloud.png";
            break;
        case 'Clear':
            weather_img.src = "/Project-16/assest/clear.png";
        case 'Rain':
            break;
            weather_img.src = "/Project-16/assest/rain.png";
        case 'Mist':
            break;
            weather_img.src = "/Project-16/assest/mist.png";
        case 'Snow':
            break;
            weather_img.src = "/Project-16/assest/snow.png";
            break;
    }
}

searchBtn.addEventListener('click', () => {
    checkWeather(inputBox.value);
})