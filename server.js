function showWeather(){

let city=document.getElementById("cityInput").value;

document.getElementById("city").innerText=city;
document.getElementById("temp").innerText="30°C";
document.getElementById("desc").innerText="Sunny";
document.getElementById("humidity").innerText="60";
document.getElementById("wind").innerText="12";

}