const prompt = require ("prompt-sync")()
const a = prompt("saisir la valeur de A :");
if(a>0){
    console.log("la valeur de a est positif");
}else if(a == 0){
     console.log("la valeur de a est null");
}else{
     console.log("la valeur de a est negatif");
}
