const regexNom = /^\p{L}[\p{L}\s'’-]{1,49}$/u;
const regexChoix = /^.+$/;
const regexQuantite = /^\d{1,6}$/;
const regexPrix = /^(?!0+([.,]0+)?$)\d{1,7}([.,]\d{1,2})?$/;
const regexUrl = /^$|^https?:\/\/\S+\.\S+$/i;
export const regles = (pname, typePlant, position, quantite, vprix, image) => [
    { champ: pname, regex: regexNom, msg: "Nom invalide : lettres seulement." },
    { champ: typePlant, regex: regexChoix, msg: "Choisissez une catégorie." },
    { champ: position, regex: regexChoix, msg: "Choisissez une exposition." },
    { champ: quantite, regex: regexQuantite, msg: "Quantité invalide : chiffres seulement." },
    { champ: vprix, regex: regexPrix, msg: "Prix invalide : nombre positif ." },
    { champ: image, regex: regexUrl, msg: "URL invalide : doit commencer par http:// ou https://" }
];

export function validerChamps(liste) {
    let valide = true;

    liste.forEach(({ champ, regex, msg }) => {
        const erreur = champ.nextElementSibling;
        const ok = regex.test(champ.value.trim());

        erreur.textContent = ok ? "" : msg;
        champ.setAttribute("aria-invalid", String(!ok));
        champ.classList.toggle("border-red-500", !ok);
        champ.classList.toggle("border-stone-300", ok);

        if (!ok) valide=false;
    });
    return valide;
}

