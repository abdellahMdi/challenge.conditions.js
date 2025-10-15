const prompt = require ("prompt-sync")()
let adm = prompt("saisir le Nom d’utilisateur : ");
let mdp = prompt("saisir votre mot de passe : ");
if(adm == "admin" ){
    if(mdp == "1234"){
        console.log("Bienvenue Admin");

    }else{
        console.log("Mot de passe incorrect" );
    }
}else{
        console.log("Utilisateur introuvable");
        
}