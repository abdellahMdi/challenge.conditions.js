const prompt = require ("prompt-sync")()

let color = prompt("Quel couleur tu voie ? : ");
switch(color){
    case "vert" :
        console.log("Allez");
        break;
    case "jaune" :
        console.log("Préparez-vous");
        break;
    case "rouge" :
        console.log("Arrêt");
        break
    default :
     console.log("je sais pas");

}