// ================= API KEY =================
const API_KEY = "60d5824fce6fae6ed20d3a093f975132";

// ================= ELEMENTS =================
const input = document.querySelector(".input input");
const btn = document.getElementById("btn");

const cityName = document.querySelector(".weather-card h2");
const dateText = document.querySelector(".weather-card p");
const temp = document.querySelector(".weather-card .temp");

const values = document.querySelectorAll(".stat .value");
const feels = values[0];
const humidity = values[1];
const wind = values[2];
const rain = values[3];

const hourList = document.querySelector(".hour-list");
const dailyList = document.querySelector(".daily-list");

// ================= BUTTON CLICK =================
btn.addEventListener("click", () => {
  const city = input.value.trim();
  if (city === "") {
    alert("City ka naam likho");
    return;
  }
  getWeather(city);
});

// ================= CURRENT WEATHER =================
function getWeather(city) {
  fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
  )
    .then(res => res.json())
    .then(data => {
      cityName.innerText = `${data.name}, ${data.sys.country}`;
      dateText.innerText = new Date().toDateString();
      temp.innerText = Math.round(data.main.temp) + "°";

      feels.innerText = Math.round(data.main.feels_like) + "°";
      humidity.innerText = data.main.humidity + "%";
      wind.innerText = Math.round(data.wind.speed * 3.6) + " km/h";
      rain.innerText = data.rain ? data.rain["1h"] + " mm" : "0 mm";

      // forecast call
      getForecast(city);
    })
    .catch(() => alert("City not found"));
}

// ================= FORECAST (FREE API) =================
function getForecast(city) {
  fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`
  )
    .then(res => res.json())
    .then(data => {
      showHourly(data.list);
      showDaily(data.list);
    });
}

// ================= HOURLY FORECAST =================
function showHourly(list) {
  hourList.innerHTML = "";

  for (let i = 0; i < 5; i++) {
    const time = new Date(list[i].dt * 1000);
    const li = document.createElement("li");
    li.className = "hour-item";

    li.innerHTML = `
      <time>${time.getHours()}:00</time>
      <span>${Math.round(list[i].main.temp)}°</span>
    `;

    hourList.appendChild(li);
  }
}

// ================= DAILY FORECAST =================
function showDaily(list) {
  dailyList.innerHTML = "";

  // har din ka 12:00 PM data
  const dailyData = list.filter(item =>
    item.dt_txt.includes("12:00:00")
  );

  dailyData.slice(0, 7).forEach(day => {
    const date = new Date(day.dt * 1000);

    const card = document.createElement("article");
    card.className = "day-card";

    card.innerHTML = `
      <span class="day-name">
        ${date.toLocaleDateString("en-US", { weekday: "short" })}
      </span>
      <span class="icon">☀️</span>
      <span class="temp">
        ${Math.round(day.main.temp_max)}°
        <small>${Math.round(day.main.temp_min)}°</small>
      </span>
    `;

    dailyList.appendChild(card);
  });
}

// ================= DEFAULT LOAD =================
getWeather("Delhi");
