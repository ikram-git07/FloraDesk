export function rechercher (liste, mot) {
    const m =mot.toLowerCase();

    return liste.filter((p) => 
        p.name.toLowerCase().includes(m) || 
        p.scientificName.toLowerCase().includes(m)
    );
}
