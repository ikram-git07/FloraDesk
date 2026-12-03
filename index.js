import { getcard } from "./api.js"
import { caluleStock } from "./calcStock.js"


const pname = document.querySelector("#pname");
const typePlant = document.querySelector("#typePlant");
const position = document.querySelector("#position");
const quantite = document.querySelector("#quantite");
const vprix = document.querySelector("#vprix");
const save = document.querySelector("#save");
const image = document.querySelector("#image");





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
                            <p class="text-sm">Stock : <strong>${plante.quantity}</strong> · <strong>${plante.price} DH</strong></p>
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

    const nouvelle = {
        id: crypto.randomUUID(),
        name: pname.value,
        scientificName: "",
        category: typePlant.value,
        exposition: position.value,
        quantity: Number(quantite.value),
        price: Number(vprix.value),
        image: image.value || "https://th.bing.com/th/id/OIP.hln6xoMCJ54vgbw8fmJ_0wHaHa?w=157&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
    };

    plants.unshift(nouvelle);
     afficher(plants);
    caluleStock(plants, calcStock, calcQuant, totl);
    form.reset();
});

const calcStock = document.querySelector("#calcStock");
const calcQuant = document.querySelector("#calcQuant");
const totl = document.querySelector("#totl");
 
const modalSupp = document.querySelector("#modalSupp");
const annulerSupp = document.querySelector("#annulerSupp");
const confirmerSupp = document.querySelector("#confirmerSupp");

// la supprission
let idASupprimer =null;

function fermerModalSupp(){
    modalSupp.classList.add("hidden");
    idASupprimer = null;
}


cparent.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete")) {
    idASupprimer = e.target.closest(".card").dataset.id;
    modalSupp.classList.remove("hidden");
  }
});

annulerSupp.addEventListener("click", fermerModalSupp);

confirmerSupp.addEventListener("click", () => {
     plants = plants.filter((p) => String(p.id) !== idASupprimer);
    afficher(plants);
    caluleStock(plants, calcStock, calcQuant, totl);
    fermerModalSupp();
});



