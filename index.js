import { getcard } from "./api.js"
import { caluleStock } from "./calcStock.js"
import { validerChamps, regles } from "./validation.js";
import { rechercher  } from "./recherche.js";
import { filtrer } from "./filter.js";
import { trier } from "./tri.js";



const pname = document.querySelector("#pname");
const scientifique = document.querySelector("#scientifique");
const typePlant = document.querySelector("#typePlant");
const position = document.querySelector("#position");
const arrosage =document.querySelector("#arrosage");
const quantite = document.querySelector("#quantite");
const vprix = document.querySelector("#vprix");
const save = document.querySelector("#save");
const image = document.querySelector("#image");

const modalmodif = document.querySelector("#modalmodif");
const annulerModif = document.querySelector("#annulerModif");


const calcStock = document.querySelector("#calcStock");
const calcQuant = document.querySelector("#calcQuant");
const totl = document.querySelector("#totl");

const modalSupp = document.querySelector("#modalSupp");
const annulerSupp = document.querySelector("#annulerSupp");
const confirmerSupp = document.querySelector("#confirmerSupp");




// affichage des plants dans lmain
const cparent = document.getElementById("continair");
console.log(cparent);
let plants = [];

function afficher(liste) {
    cparent.innerHTML = "";
    liste.forEach((plante) => {
        cparent.innerHTML += `
                       <article class="card overflow-hidden rounded-xl bg-white" data-id="${plante.id}">                       
                        <div class="relative aspect-[4/3] overflow-hidden bg-[#f0eee8]">
                   <img src="${plante.image}" alt="${plante.name} image" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
                  ${plante.quantity <= 5 ? `
                    <span class="absolute left-3 top-3 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white">Stock
                            critique</span>
                    ` : ""
            }

               </div>   
                        <div class=" space-y-1 p-4">
                            <h3 class="font-semibold text-green-800">${plante.name}</h3>
                            <p class="text-sm italic text-stone-600">${plante.scientificName}</p>
                            <p class="text-sm"><span
                                    class="rounded bg-green-100 px-2 py-0.5 text-green-800">${plante.category}</span> · ${plante.exposition}
                            </p>
                            <p class="text-sm"> <strong>${plante.watering} </strong> . Stock : <strong>${plante.quantity}</strong> </p> 
                         <p> <strong>${plante.price} DH</strong></p>
                            <div class="flex flex-row flex-nowrap gap-2 pt-3">
                                <button type="button"
                                    class=" modif rounded-lg bg-amber-500 px-4 py-1.5 text-sm font-medium hover:bg-amber-400">Modifier</button>
                                <button type="button"
                                    class="delete rounded-lg bg-red-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-red-500">Supprimer</button>
                            </div>
                        </div>
                    </article> 
`
    })
}


async function init() {
    plants = await getcard();
    caluleStock(plants, calcStock, calcQuant, totl)
    afficher(plants);
}
init();


const form = save.closest("form");
form.addEventListener("submit", (e) => {
    e.preventDefault();

     if (!validerChamps(regles(pname, typePlant, position, quantite, vprix, image))) 
        return;

    const nouvelle = {
        id: crypto.randomUUID(),
        name: pname.value,
        scientificName: scientifique.value,
        watering: arrosage.value,
        category: typePlant.value,
        exposition: position.value,
        quantity: Number(quantite.value),
        price: Number(vprix.value.replace(",", ".")),
        image: image.value || "https://th.bing.com/th/id/OIP.hln6xoMCJ54vgbw8fmJ_0wHaHa?w=157&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
    };

    plants.unshift(nouvelle);
    afficher(plants);
    caluleStock(plants, calcStock, calcQuant, totl);
    form.reset();
});




// la supprission
let idASupprimer = null;
let idmodifer = null;
function fermerModalSupp() {
    modalSupp.classList.add("hidden");
}

cparent.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete")) {
        idASupprimer = e.target.closest(".card").dataset.id;
        modalSupp.classList.remove("hidden");
    }
        else if (e.target.classList.contains("modif")) {
        idmodifer = e.target.closest(".card").dataset.id;
        const warda = plants.find((p) => String(p.id) === idmodifer);

        document.querySelector("#modifName").value = warda.name;
        document.querySelector("#modifScientifique").value=warda.scientificName
        document.querySelector("#modifTypePlant").value = warda.category;
        document.querySelector("#modifPosition").value = warda.exposition;
        document.querySelector("#modifArrosage").value = warda.watering;
        document.querySelector("#modifQuantite").value = warda.quantity;
        document.querySelector("#modifVprix").value = warda.price;
        document.querySelector("#modifImage").value = warda.image;

        afficherModalmodif();
    }
});


annulerSupp.addEventListener("click", fermerModalSupp);
confirmerSupp.addEventListener("click", () => {
    plants = plants.filter((p) => String(p.id) !== idASupprimer);
    afficher(plants);
    caluleStock(plants, calcStock, calcQuant, totl);
    fermerModalSupp();
});

// la modification
annulerModif.addEventListener("click", annulerModificat);
document.querySelector("#formModif").addEventListener("submit", (e) => {
    e.preventDefault();
    console.log("submit khdam", idmodifer);
    const plante =plants.find((p)=> String(p.id) === idmodifer);

    plante.name = document.querySelector("#modifName").value;
    plante.scientificName =document.querySelector("#modifScientifique").value;
    plante.watering =document.querySelector("#modifArrosage").value;
    plante.category = document.querySelector("#modifTypePlant").value;
    plante.exposition = document.querySelector("#modifPosition").value;
    plante.quantity = Number(document.querySelector("#modifQuantite").value);
    plante.price = Number(document.querySelector("#modifVprix").value);
    plante.image = document.querySelector("#modifImage").value;

    afficher(plants);
    caluleStock(plants, calcStock, calcQuant, totl);
    annulerModificat();
    idmodifer = null;
});


function afficherModalmodif() {
    modalmodif.classList.add("flex");
    modalmodif.classList.remove("hidden");

}

function annulerModificat() {
    modalmodif.classList.remove("flex");
    modalmodif.classList.add("hidden");
}


const recherche = document.querySelector("#recherche");
const vide = document.querySelector("#vide");
const filtre = document.querySelector("#filtre");

recherche.addEventListener("input", () => {
    const resultat = rechercher(plants, recherche.value);

    afficher(resultat);
    vide.classList.toggle("hidden", resultat.length > 0);
});



filtre.addEventListener("change", () => {
    const resultat = filtrer(plants, filtre.value);

    afficher(resultat);
    vide.classList.toggle("hidden", resultat.length > 0);
});



const tri = document.querySelector("#tri");
tri.addEventListener("change", () => {
    afficher(trier(plants, tri.value));
});


function appliquerFiltres() {
    let resultat = plants;
    resultat = rechercher(resultat, recherche.value);
    resultat = filtrer(resultat, filtre.value);
    resultat = trier(resultat, tri.value);
    afficher(resultat);

    vide.classList.toggle("hidden", resultat.length > 0);
}

recherche.addEventListener("input", appliquerFiltres);
filtre.addEventListener("change", appliquerFiltres);
tri.addEventListener("change", appliquerFiltres);