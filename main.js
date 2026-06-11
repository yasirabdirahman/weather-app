const apiKey = "790f10478add2de6ecc7f9f71659ad69";

async function getWeather(){

    const city = document.getElementById("city").value;

    if(city === ""){
        alert("Enter city name");
        return;
    }

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(url);
        const data = await response.json();

        if(data.cod !== 200){
            alert("City not found");
            return;
        }

        document.getElementById("cityName").innerText =
        data.name;

        document.getElementById("temp").innerText =
        Math.round(data.main.temp) + "°C";

        document.getElementById("description").innerText =
        data.weather[0].description;

        document.getElementById("humidity").innerText =
        data.main.humidity;

        document.getElementById("wind").innerText =
        data.wind.speed;

        const icon =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        document.getElementById("icon").src = icon;

    }
    catch(error){
        alert("Error loading weather data");
    }

}