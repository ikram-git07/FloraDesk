export function trier(liste, critere) {
    const copie = [...liste];

    if (critere === "nom-asc") {
        copie.sort((a, b) => a.name.localeCompare(b.name));
    } else if (critere === "nom-desc") {
        copie.sort((a, b) => b.name.localeCompare(a.name));
    } else if (critere === "prix-asc") {
        copie.sort((a, b) => a.price - b.price);
    } else if (critere === "prix-desc") {
        copie.sort((a, b) => b.price - a.price);
    } else if (critere === "qte-asc") {
        copie.sort((a, b) => a.quantity - b.quantity);
    } else if (critere === "qte-desc") {
        copie.sort((a, b) => b.quantity - a.quantity);
    }
    return copie;
}