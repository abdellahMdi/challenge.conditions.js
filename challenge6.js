const prompt = require ("prompt-sync")()
const year4 = prompt("saisir l'année : ");
if(year4 % 4 == 0){
    console.log("cette année est bissextile")
}else{
    console.log("cette année n'est pas bissextile")
}