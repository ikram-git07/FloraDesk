export function sauvgarde(city, leMeteo){
    const getCordone ={
        ville :city,
        meteo :leMeteo
    }
    localStorage.setItem("meteo", JSON.stringify(getCordone));
}

export function recopmeteo(){
    const recopier = localStorage.getItem("meteo");
    return recopier ? JSON.parse(recopier) : null;
    
}