const cityInput = document.getElementById("cityInput");

const searchBtn = document.getElementById("searchBtn");

const errorMessage = document.getElementById("errorMessage");

const weatherCard = document.getElementById("weatherCard");

const cityName = document.getElementById("cityName");

const temperature = document.getElementById("temperature");

const humidity = document.getElementById("humidity");

const windSpeed = document.getElementById("windSpeed");

const weatherDescription = document.getElementById("weatherDescription");



// API KEY
const apiKey = "YOUR_API_KEY";



// FETCH WEATHER
async function getWeather(city) {

  try {

    errorMessage.textContent = "";

    weatherCard.style.display = "none";



    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );



    // ERROR HANDLING
    if (!response.ok) {
      throw new Error("City not found");
    }



    // PARSE JSON
    const data = await response.json();



    // DISPLAY DATA
    cityName.textContent = data.name;

    temperature.textContent =
      `Temperature: ${data.main.temp} °C`;

    humidity.textContent =
      `Humidity: ${data.main.humidity}%`;

    windSpeed.textContent =
      `Wind Speed: ${data.wind.speed} m/s`;

    weatherDescription.textContent =
      `Weather: ${data.weather[0].description}`;



    weatherCard.style.display = "block";

  }

  catch(error){

    errorMessage.textContent = error.message;

  }

}



// SEARCH BUTTON
searchBtn.addEventListener("click", () => {

  const city = cityInput.value.trim();

  if(city === ""){

    errorMessage.textContent =
      "Please enter a city name";

    return;
  }

  getWeather(city);

});