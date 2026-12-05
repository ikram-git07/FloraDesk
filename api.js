 export async function getcard(){
    try{
        console.log("test");
            const getplant = await fetch( "./data.json");
            if (!getplant.ok){
                throw new Error("erreur depuis le web");
            }
            const resultat =await getplant.json();
            return resultat.plants;
            // console.log(resultat)
    }catch (erreur){
        console.log(erreur.message)
    }
}








