


const ville =document.querySelector("#ville");
const voirMeteo =document.querySelector("#voirMeteo");
const chargement =document.querySelector("#chargement");
const Temperature =document.querySelector("#Temperature");
const timeKm =document.querySelector("#timeKm");
const teauxMm =document.querySelector("#teauxMm");
const Conseil=document.querySelector("#Conseil");
const addville =document.querySelector("#addville");
const weatherSection = document.querySelector("#weather");


// import {getMeteo} from "./apiMeteo.js"
// import {sauvgarde, recopmeteo}  from "./localstorage.js"

voirMeteo.addEventListener("click", async()=> {
     const afficher = ville.value;
     console.log(afficher)
     

})


function getConseil(temperature, precipitation) {
  if (precipitation > 0) {
    return "Des précipitations sont enregistrées actuellement. Vérifiez l'humidité du sol avant d'arroser.";
  }

  if (temperature >= 30) {
    return "Temps chaud : surveillez l'humidité du sol. Si nécessaire, privilégiez un arrosage tôt le matin ou en soirée.";
  }

  return "Aucune précipitation enregistrée actuellement. Vérifiez l'humidité du sol avant d'arroser.";
}


function afficherMeteo (ville, meteo){
    addville.textContent=ville;

    Temperature.textContent=(meteo.temperature_2m);
    timeKm.textContent=(meteo.wind_speed_10m);
    teauxMm.textContent=(meteo.precipitation);

Conseil.textContent =getConseil(
    meteo.temperature_2m,
    meteo.precipitation
);
}


