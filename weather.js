const apikey = "6e784a798a7ffac4626cdd6047faf0f2";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkweather(city) {
  const response = await fetch(apiUrl + city + `&appid=${apikey}`);

  if (response.status == 404) {
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
  } else {
    var data = await response.json();

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML =
      Math.round(data.main.temp) + "°C ";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";
    const weather = data.weather[0].main;

    if (weather == "Clear") {
      weatherIcon.src = "images/clear.png";
    } else if (weather == "Clouds") {
      weatherIcon.src = "images/clouds.png";
    } else if (weather == "Rain") {
      weatherIcon.src = "images/rain.png";
    } else if (weather == "Snow") {
      weatherIcon.src = "images/snow.png";
    } else if (weather == "Mist") {
      weatherIcon.src = "images/mist.png";
    } else if (weather == "Drizzle") {
      weatherIcon.src = "images/drizzle.png";
    }
  }
}

searchBtn.addEventListener("click", () => {
  checkweather(searchBox.value);
  document.querySelector(".weather").style.display = "block";
  document.querySelector(".error").style.display = "none";
});
searchBox.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    checkweather(searchBox.value);
    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
  }
});
