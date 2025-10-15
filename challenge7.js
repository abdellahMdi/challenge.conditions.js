const prompt = require ("prompt-sync")()
let motdp = prompt("donner moi une mot de passe");
let longeur = motdp.length
if(longeur >= 8){
    console.log("")
}