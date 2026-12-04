export function filtrer(liste, categorie){
    if (categorie === "")
        return liste;
    return liste.filter((p) => p.category === categorie);

} 
