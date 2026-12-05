

import {getMeteo, getWeather} from "./apiMeteo.js"
import {sauvgarde, recopmeteo}  from "./localstorage.js"

const ville =document.querySelector("#ville");
const voirMeteo =document.querySelector("#voirMeteo");
const chargement =document.querySelector("#chargement");
const erreurMeteo = document.querySelector("#erreurMeteo");
const Temperature =document.querySelector("#Temperature");
const timeKm =document.querySelector("#timeKm");
const teauxMm =document.querySelector("#teauxMm");
const Conseil=document.querySelector("#Conseil");
const addville =document.querySelector("#addville");
const weatherSection = document.querySelector("#weather");


function getConseil(temperature, precipitation) {
  if (precipitation > 0) {
    return "Risque de pluie : réduire l'arrosage extérieur.";
  }

  if (temperature >= 30) {
    return "Forte chaleur : surveiller l'hydratation.";
  }

  return "Conditions normales : arrosage habituel.";
}


function afficherMeteo (nomVille, meteo){
    addville.textContent=nomVille;

    Temperature.textContent=`Température : ${meteo.temperature_2m} °C`;
    timeKm.textContent=`Vent : ${meteo.wind_speed_10m} km/h`;
    teauxMm.textContent=`Précipitations : ${meteo.precipitation} mm`;

Conseil.textContent =getConseil(meteo.temperature_2m, meteo.precipitation);
   
}

async function chercher(nomVille){
  chargement.classList.remove("hidden");
  erreurMeteo.classList.add("hidden");

  try{
    const lieu =await getMeteo(nomVille);
    const meteo =await getWeather(lieu.latitude, lieu.longitude);

      afficherMeteo(lieu.name, meteo);
  sauvgarde(lieu.name, meteo);

  } catch  (erreur){
    erreurMeteo.textContent =erreur.message === "ville introuvable" 
    ? "ville introuvable."
     : "Erreur réseau : vérifiez votre connexion."

     erreurMeteo.classList.remove("hidden");
  } finally{
    chargement.classList.add("hidden");
  }
 }

voirMeteo.addEventListener("click", ()=>{
  const nom =ville.value;

  if (nom == ""){
    erreurMeteo.textContent ="Entrez une ville.";
    erreurMeteo.classList.remove("hidden");
    return;
  }
  chercher(nom);

});

const derniere =recopmeteo();
if (derniere){
  ville.value =derniere.ville;
  chercher(derniere.ville);

}
