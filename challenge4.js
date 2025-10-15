const prompt = require ("prompt-sync")()
let num1 = prompt("saisir le nombre 1 : ");
let num2 = prompt("saisir le nombre 2 : ");
if (num1 > num2){
    console.log("le nombre",num1,"est plus grand que",num2);
}else if (num1 < num2){
  console.log("le nombre",num2,"est plus grand que",num1);   
}else{
     console.log("le nombre",num1,"est égale à",num2);
}