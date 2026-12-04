const ville =document.querySelector("#ville");
const voirMeteo =document.querySelector("#voirMeteo");
const chargement =document.querySelector("#chargement");
const Temperature =document.querySelector("#Temperature");
const timeKm =document.querySelector("#timeKm");
const teauxMm =document.querySelector("#teauxMm");
const Conseil=document.querySelector("#Conseil");
const addville =document.querySelector("#addville");



import {getMeteo, getWeather} from "./apiMeteo.js"
import {sauvgarde, recopmeteo}  from "./localstorage.js"

voirMeteo.addEventListener("click", ()=> {
     const afficher = ville.value;
     console.log(afficher)
})

function afficherMeteo (ville, meteo){
    addville.textContent=ville;

    Temperature.textContent=(meteo.temperature_2m);
    



}
