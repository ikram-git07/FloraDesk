export function caluleStock (plants, calcStock, calcQuant, totl){
    const rference = plants.filter((i) => i.quantity > 1 );
    calcStock.textContent =rference.length

    const totalQuan =plants.reduce((acc, plante) =>{
        return acc + plante.quantity;
    }, 0);
// console.log(totalQuan)
calcQuant.textContent =totalQuan

const price =plants.reduce((acc, plante) =>{
    return acc + (plante.price) * (plante.quantity);

}, 0);

totl.textContent =price + " DH"

}