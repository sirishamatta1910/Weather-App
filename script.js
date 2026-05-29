async function getWeather() {

    const city = document.getElementById("city").value;

    const apiKey = "37575a956b324965e1ff7f4d3c51eb27";

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);

    const data = await response.json();

    console.log(data);

    if(data.cod == 200){

        document.getElementById("cityName").innerHTML =
        data.name;

        document.getElementById("temperature").innerHTML =
       "🌡️ Temperature: " + data.main.temp + " °C";

        document.getElementById("description").innerHTML =
        "🌤️ Weather: " + data.weather[0].description;

        document.getElementById("humidity").innerHTML =
       "💧 Humidity: "+ data.main.humidity + "%";

        document.getElementById("wind").innerHTML =
       "🌬️ Wind Speed: "+ data.wind.speed + " km/h";

    }

    else{

        alert("City not found or API not active yet");

    }

}