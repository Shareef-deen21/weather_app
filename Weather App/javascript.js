const apiKey = "303a7d9475fc3fa95c85d1cf153ab41e";
const apiURL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchbtn = document.querySelector(".search button");
const weathericon = document.querySelector(".weathericon")

async function checkWeather(city) {
    const response = await fetch(apiURL + city + `&appid=${apiKey}`);
    var data = await response.json();

    console.log(data);

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°c";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";

    if(data.weather[0].main == "Clouds"){
        weathericon.src = "./images/clouds.png";
    }
    else if(data.weather[0].main == "Clear"){
        weathericon.src = "./images/clear.png";
    }
    else if(data.weather[0].main == "Rain"){
        weathericon.src = "./images/rain.png";
    }
    else if(data.weather[0].main == "Drizzle"){
        weathericon.src = "./images/drizzle.png";
    }
    else if(data.weather[0].main == "Mist"){
        weathericon.src = "./images/mist.png";
    }
    else if(data.weather[0].main == "Snow"){
        weathericon.src = "./images/snow.png";
    }
}

searchbtn.addEventListener("click", ()=>{
    checkWeather(searchBox.value);
})
