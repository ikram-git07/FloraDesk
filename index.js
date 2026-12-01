import { getcard } from "./api.js"


const pname = document.querySelector("#pname");
const typePlant = document.querySelector("#typePlant");
const pposition = document.querySelector("#position");
const quantite = document.querySelector("#quantite");
const vprix = document.querySelector("#vprix");
const save = document.querySelector("#save");
const annuler = document.querySelector("#annuler");

// affichage des plants dans aside 
const cparent = document.getElementById("continair");
console.log(cparent);
async function cparente() {
    const afficher = await getcard();
    cparent.innerHTML = "";
    afficher.forEach((plante) => {
        cparent.innerHTML += `


                 <article class="overflow-hidden rounded-xl bg-white ">
                       
                        <div class="relative aspect-[4/3] overflow-hidden bg-[#f0eee8]">
                <img src="${plante.image}" alt="${plante.name} image" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
            </div>
                        
                        <div class="space-y-1 p-4">
                            <h3 class="font-semibold text-green-800">${plante.name}</h3>
                            <p class="text-sm italic text-stone-600">${plante.scientificName}</p>
                            <p class="text-sm"><span
                                    class="rounded bg-green-100 px-2 py-0.5 text-green-800">${plante.category}</span> · ${plante.exposition}
                            </p>
                            <p class="text-sm">Stock : <strong>${plante.quantity}</strong> · <strong>${plante.price} DH</strong></p>
                            <div class="flex flex-row flex-nowrap gap-2 pt-3">
                                <button type="button"
                                    class="rounded-lg bg-amber-500 px-4 py-1.5 text-sm font-medium hover:bg-amber-400">Modifier</button>
                                <button type="button"
                                    class="rounded-lg bg-red-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-red-500">Supprimer</button>
                            </div>
                        </div>
                    </article>
                
`
    })
}
cparente();



