const pname =document.querySelector("#pname");
const typePlant =document.querySelector("#typePlant");
const pposition =document.querySelector("#position");
const quantite =document.querySelector("#quantite");
const vprix =document.querySelector("#vprix");
const save =document.querySelector("#save");
const annuler =document.querySelector("#annuler");


// pname.addEventListener("input", ()=>{
//     const name=pname.value;
//     console.log(name)
// })

// quantite.addEventListener("input", ()=>{

// })
import {getcard} from "./api.js"
await getcard();