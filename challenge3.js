const prompt = require ("prompt-sync")()
let q = prompt("saisir votre age : ");
if(q>=18){
    console.log("Éligibldeux e au vote");
}else{
    console.log("Non éligible");
}